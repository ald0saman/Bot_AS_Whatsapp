// QR Code Terminal
const qrcode = require('qrcode-terminal');

// Whatsapp Web JS
const { Client, LocalAuth } = require('whatsapp-web.js');

// MySQL
const db = require("./database/mysql");

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    }
});

const PREFIX = "!";

client.on('qr', (qr) => {
    qrcode.generate(qr, { small: true });
});

client.on("ready", async () => {
    console.log("Client is ready!");
});

client.on("error", async (err) => {
    console.error("Client encountered an error:", err);
});

client.on('message', async (message) => {
    if (message.body.startsWith(PREFIX)) {
        const args = message.body.slice(1).split(" ");
        const commandName = args[0].toLowerCase();
        
        try {
            const command = require(`./commands/${commandName}.js`);
            await command.execute(message, args, db);
        } catch {
            message.reply("❌ Perintah tersebut tidak tersedia.");
        }
    } else if (message.body.toLowerCase() === "info mk") {
        const command = require(`./commands/mk.js`);
        await command.execute(message, ["mk", "show"], db);
    } else if (message.body.toLowerCase() === "info mk besok") {
        const command = require(`./commands/mk.js`);
        await command.execute(message, ["mk", "show", "besok"], db);
    } else {
        const messageBody = message.body.toLowerCase();

        db.query("SELECT * FROM chat_keyword WHERE keyword = ? ORDER BY id DESC LIMIT 1", [messageBody], (err, rows) => {
            if (err) return console.log(err);
            if (rows.length === 0) return;

            const data = rows[0];

            db.query("UPDATE chat_keyword SET count_used = count_used + 1 WHERE id = ?", [data.id], (err2) => {
                if (err2) return console.log(err2);

                message.reply(data.reply);
            });
        });
    }
});

client.initialize();