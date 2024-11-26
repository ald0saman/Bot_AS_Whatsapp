const cron = require("node-cron");
const fs = require("fs");
const qrcode = require("qrcode-terminal");
const { Client, LocalAuth } = require("whatsapp-web.js");
const { default: axios } = require("axios");
const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    }
});
const PREFIX = "!";
const COOLDOWN_TIME = 1800 * 1000; 
const cooldownMap = new Map();

client.on("qr", (qr) => {
    qrcode.generate(qr, { small: true });
});

client.on("ready", async () => {
    console.log("Client is ready!");
    await client.sendMessage("120363353686132400@g.us", "Client is ready!");
});

client.on("error", async (err) => {
    console.error("Client encountered an error:", err);
    await client.sendMessage("120363353686132400@g.us", "Client encountered an error: " + err);
});

client.initialize();

client.on("message", async (message) => {
    const chat = await message.getChat();
    
    const command = (commandName) => {
        return message.body.toLowerCase().startsWith(PREFIX + commandName);
    };

    if (command("ping")) {
        chat.sendStateTyping();
        await message.reply("Pong!");
    } else if (command("quote")) {
        const fileData = fs.readFileSync("/home/as-server-01/Bot_AS_Whatsapp/message.json", "utf8");
        const jsonData = JSON.parse(fileData);
        const messageData = jsonData.message_motivasi;
        const randomAngka = Math.floor(Math.random() * messageData.length + 1);

        console.log(messageData[randomAngka]);

        chat.sendStateTyping();
        await message.reply(messageData[randomAngka]);
    } else {
        if (!message.from.includes("@c.us")) return 1;

        const senderNumber = message.from.replace('@c.us', '');
        const currentTime = Date.now();
        
        if (cooldownMap.has(senderNumber)) {
            const lastMessageTime = cooldownMap.get(senderNumber);
            
            if (currentTime - lastMessageTime < COOLDOWN_TIME) {
                console.log(`Pesan dari ${senderNumber} diabaikan karena masih dalam cooldown.`);
                return;
            }
        }
        
        cooldownMap.set(senderNumber, currentTime);
        
        chat.sendStateTyping();
        await chat.sendMessage("Halo! 👋 Terima kasih telah menghubungi Aldo Saman. Saat ini Aldo mungkin sedang sibuk dan tidak dapat membalas pesan Anda. Silakan tunggu hingga Aldo dapat membalas pesan Anda. 😊\n\n_```Pesan ini dikirim secara otomatis oleh bot asisten Aldo Saman.```_");
    }
});

cron.schedule("0 7 * * *", async () => {
    const fileData = fs.readFileSync("/home/as-server-01/Bot_AS_Whatsapp/message.json", "utf8");
    const jsonData = JSON.parse(fileData);
    const messageData = jsonData.message_selamat_pagi;
    const randomAngka = Math.floor(Math.random() * messageData.length + 1);
    await client.sendMessage("6282343014320-1616721919@g.us", messageData[randomAngka]);
});
