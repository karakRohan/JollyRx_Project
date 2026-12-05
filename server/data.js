// Fictional sample data only.
// Private records are never sent by /api/catalog.

const plants = [
    {
        nodeId: "NODE-BD-01",
        molecule: "Paracetamol",
        dosageForm: "Tablets",
        certification: "WHO-GMP / Schedule M",
        moq: "100,000 tablets",
        strength: "500 mg",
        leadTime: "6–8 weeks",
        region: "South Asia",
        description: "High-volume oral solid dosage manufacturing capability.",
        availability: "Accepting enquiries"
    },
    {
        nodeId: "NODE-GJ-02",
        molecule: "Amoxicillin",
        dosageForm: "Capsules",
        certification: "WHO-GMP",
        moq: "50,000 capsules",
        strength: "500 mg",
        leadTime: "8–10 weeks",
        region: "West India",
        description: "Capsule manufacturing capability for institutional buyers.",
        availability: "Accepting enquiries"
    },
    {
        nodeId: "NODE-KA-03",
        molecule: "Azithromycin",
        dosageForm: "Tablets",
        certification: "Schedule M",
        moq: "75,000 tablets",
        strength: "250 mg",
        leadTime: "7–9 weeks",
        region: "South India",
        description: "Flexible batch planning for qualified B2B procurement teams.",
        availability: "Limited slots"
    }
];

const privatePlants = [
    {
        nodeId: "NODE-BD-01",
        realPlantName: "BlueRiver Formulations Pvt. Ltd. (FICTIONAL)",
        factoryAddress: "Example Industrial Estate, Dhaka (FICTIONAL)",
        licenseNo: "DUMMY-DL-BD-001",
        siteMasterFile: "SMF-DEMO-BD-01"
    },
    {
        nodeId: "NODE-GJ-02",
        realPlantName: "WestCrest Pharma Works (FICTIONAL)",
        factoryAddress: "Sample Pharma Park, Ahmedabad (FICTIONAL)",
        licenseNo: "DUMMY-DL-GJ-002",
        siteMasterFile: "SMF-DEMO-GJ-02"
    },
    {
        nodeId: "NODE-KA-03",
        realPlantName: "Southern Arc Healthcare Manufacturing (FICTIONAL)",
        factoryAddress: "Mock Industrial Zone, Bengaluru (FICTIONAL)",
        licenseNo: "DUMMY-DL-KA-003",
        siteMasterFile: "SMF-DEMO-KA-03"
    }
];

module.exports = {
    plants,
    privatePlants
};