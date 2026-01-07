const fs = require('fs');
const redis = require('redis');

// Kết nối Redis với password
const client = redis.createClient();

client.on('error', (err) => {
    console.error('Redis error:', err);
});


async function exportWallets() {
    try {
        await client.connect();

        const key = "hotwalletkey";
        const members = await client.sMembers(key);

        const lines = members.map(m => {
            const obj = JSON.parse(m);
            return `${obj.address} ${obj.name}`;
        });

        fs.writeFileSync("wallets.txt", lines.join("\n"), "utf8");
        console.log("✅ Exported wallets.txt thành công!");

    } catch (err) {
        console.error("❌ Error:", err);
    } finally {
        await client.quit();
    }
}

exportWallets();