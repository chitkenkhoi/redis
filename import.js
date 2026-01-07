const fs = require('fs');
const redis = require('redis');

// Kết nối Redis với password
const client = redis.createClient();

client.on('error', (err) => {
  console.error('Redis error:', err);
});

async function importWallets() {
  try {
    await client.connect();

    const key = "hotwalletkey";

    const data = fs.readFileSync("wallets.txt", "utf8");
    const lines = data.split("\n").map(l => l.trim()).filter(l => l);

    const pipeline = client.multi();

    for (const line of lines) {
      const [address, ...nameParts] = line.split(" ");
      const name = nameParts.join(" ");
      const obj = { address, name };
      pipeline.sAdd(key, JSON.stringify(obj));
    }

    await pipeline.exec();

    console.log("✅ Imported wallets.txt vào Redis thành công!");

  } catch (err) {
    console.error("❌ Error:", err);
  } finally {
    await client.quit();
  }
}

importWallets();