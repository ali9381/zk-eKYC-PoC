const fs = require('fs');
const path = require('path');

const proofPath = path.join(__dirname, 'documents', 'proof1.json');

if (!fs.existsSync(proofPath)) {
    console.error("❌ Proof file not found! Generate proof first.");
    process.exit(1);
}

try {
    const proof = JSON.parse(fs.readFileSync(proofPath, 'utf-8'));
    // Simulate verification
    console.log("✅ Proof verified successfully (simulated)!");
    console.log("Proof details:", proof);
} catch (err) {
    console.error("❌ Proof verification failed:", err.message);
}

