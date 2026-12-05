const { URLSearchParams } = require("node:url");

let token = null;
let expires = 0;

async function accessToken() {
    if (token && Date.now() < expires - 60000)
        return token;

    const keys = [
        "ZOHO_CLIENT_ID",
        "ZOHO_CLIENT_SECRET",
        "ZOHO_REFRESH_TOKEN"
    ];
    const missing = keys.filter(k => !process.env[k]);

    if (missing.length)
        throw Error("Missing Zoho OAuth settings: " + missing.join(", "));

    const body = new URLSearchParams({
        refresh_token: process.env.ZOHO_REFRESH_TOKEN,
        client_id: process.env.ZOHO_CLIENT_ID,
        client_secret: process.env.ZOHO_CLIENT_SECRET,
        grant_type: "refresh_token"
    });

    const r = await fetch(
        (process.env.ZOHO_ACCOUNTS_URL || "https://accounts.zoho.in") +
            "/oauth/v2/token",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body
        }
    );

    const j = await r.json();

    if (!r.ok || !j.access_token)
        throw Error(j.error || "Zoho token refresh failed");

    token = j.access_token;
    expires =
        Date.now() + Number(j.expires_in || 3600) * 1000;

    return token;
}

async function sendRfq(x) {
    if (!process.env.ZOHO_CREATOR_OWNER)
        throw Error("ZOHO_CREATOR_OWNER missing");

    const t = await accessToken();
    const owner = process.env.ZOHO_CREATOR_OWNER;
    const app =
        process.env.ZOHO_CREATOR_APP_LINK_NAME ||
        "jollyrx_internal_vault";
    const form =
        process.env.ZOHO_CREATOR_FORM_LINK_NAME ||
        "RFQ_Inquiries";
    const url =
        `${process.env.ZOHO_API_BASE || "https://www.zohoapis.in"}` +
        `/creator/v2.1/data/${encodeURIComponent(owner)}` +
        `/${encodeURIComponent(app)}/form/${encodeURIComponent(form)}`;

    const data = {
        Buyer_Name: x.buyerName,
        Buyer_Email: x.email,
        Target_Quantity: x.targetQuantity,
        Node_ID: x.nodeId,
        Molecule: x.molecule,
        Dosage_Form: x.dosageForm,
        Buyer_Notes: x.notes || "",
        Inquiry_Status: "New",
        Source: "JollyRx storefront"
    };

    const r = await fetch(url, {
        method: "POST",
        headers: {
            Authorization: `Zoho-oauthtoken ${t}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ data })
    });

    const j = await r.json();

    if (!r.ok || j.code !== 3000)
        throw Error(j.message || `Creator API ${r.status}`);

    return j;
}

module.exports = { sendRfq };
