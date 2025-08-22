const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');


const docPath = path.join(__dirname, 'documents', 'citizen1.json');
const proofPath = path.join(__dirname, 'documents', 'proof1.json');

if (!fs.existsSync(docPath)) {
    console.error("❌ Please add a citizen JSON document in documents/");
    process.exit(1);
}

try {
    const doc = JSON.parse(fs.readFileSync(docPath, 'utf-8'));
    // Simulate ZK proof generation
    const proof = {
        proofId: "proof_" + Date.now(),
        verifiedFields: Object.keys(doc),
        timestamp: new Date().toISOString()
    };
    fs.writeFileSync(proofPath, JSON.stringify(proof, null, 2));
    console.log("✅ Proof generated successfully (simulated) at:", proofPath);
} catch (err) {
    console.error("❌ Error generating proof:", err.message);
}

