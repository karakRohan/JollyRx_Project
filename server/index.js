
require("dotenv").config();

const express = require("express"),
    helmet = require("helmet"),
    cors = require("cors"),
    rateLimit = require("express-rate-limit"),
    path = require("path"),
    crypto = require("crypto");

const { plants } = require("./data"),
    { sendRfq } = require("./zoho");

const app = express(),
    inbox = [];

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: true }));
app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "../public")));

app.use(
    "/api/rfq",
    rateLimit({
        windowMs: 900000,
        limit: 20
    })
);

app.get("/api/health", (q, s) =>
    s.json({
        status: "ok",
        mode: process.env.INTEGRATION_MODE || "demo"
    })
);

app.get("/api/catalog", (q, s) =>
    s.json(
        plants.map(
            ({
                nodeId,
                molecule,
                dosageForm,
                certification,
                moq,
                strength,
                leadTime,
                region,
                description,
                availability
            }) => ({
                nodeId,
                molecule,
                dosageForm,
                certification,
                moq,
                strength,
                leadTime,
                region,
                description,
                availability
            })
        )
    )
);

app.post("/api/rfq", async (q, s) => {
    const {
        buyerName,
        email,
        targetQuantity,
        nodeId,
        notes = ""
    } = q.body || {};

    const p = plants.find(x => x.nodeId === nodeId);

    if (
        typeof buyerName !== "string" ||
        buyerName.trim().length < 2 ||
        buyerName.length > 100
    )
        return s.status(400).json({
            error: "Enter a valid buyer name."
        });

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "")))
        return s.status(400).json({
            error: "Enter a valid email."
        });

    const qty = Number(targetQuantity);

    if (
        !Number.isSafeInteger(qty) ||
        qty < 1 ||
        qty > 100000000
    )
        return s.status(400).json({
            error: "Quantity must be a positive whole number."
        });

    if (!p)
        return s.status(400).json({
            error: "Unknown masked node."
        });

    if (typeof notes !== "string" || notes.length > 1000)
        return s.status(400).json({
            error: "Notes too long."
        });

    const x = {
        id: "RFQ-" + crypto.randomUUID().slice(0, 8).toUpperCase(),
        buyerName: buyerName.trim(),
        email: String(email).trim().toLowerCase(),
        targetQuantity: qty,
        nodeId: p.nodeId,
        molecule: p.molecule,
        dosageForm: p.dosageForm,
        notes: notes.trim(),
        status: "New",
        createdAt: new Date().toISOString()
    };

    try {
        if (
            (process.env.INTEGRATION_MODE || "demo").toLowerCase() === "zoho"
        ) {
            await sendRfq(x);

            return s.status(201).json({
                message: "RFQ submitted to Zoho Creator.",
                reference: x.id
            });
        }

        inbox.unshift(x);

        s.status(201).json({
            message: "RFQ received in local demo mode.",
            reference: x.id
        });

    } catch (e) {
        console.error(e.message);

        s.status(502).json({
            error: "Zoho submission failed. Verify OAuth, Creator form link name and API permissions."
        });
    }
});

app.get("/api/demo/inquiries", (q, s) => {
    if (
        (process.env.INTEGRATION_MODE || "demo").toLowerCase() !== "demo"
    )
        return s.sendStatus(404);

    s.json(inbox);
});

app.get("*", (q, s) =>
    s.sendFile(path.join(__dirname, "../public/index.html"))
);

app.listen(
    process.env.PORT || 3000,
    () =>
        console.log(
            "JollyRx running on http://localhost:" +
            (process.env.PORT || 3000)
        )
);
