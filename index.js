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

client.on("qr", (qr) => {
    qrcode.generate(qr, { small: true });
});

client.on("ready", async () => {
    console.log("Client is ready!");

    // const chats = await client.getChats(); // Ambil semua chat
    // const groupChats = chats.filter(chat => chat.isGroup); // Filter hanya grup

    // // Tampilkan semua ID grup
    // groupChats.forEach(chat => {
    //     console.log(`Group Name: ${chat.name}, Group ID: ${chat.id._serialized}`);
    // });
});

client.initialize();

client.on("message", async (message) => {
    const chat = await message.getChat();
    chat.sendStateTyping();

    const command = (commandName) => {
        return message.body.toLowerCase().startsWith(PREFIX + commandName);
    };

    if (command("ping")) {
        await message.reply("Pong!");
    } /* else if (command("question")) {
        const parts = message.body.split(' ');
        const question = parts.slice(1).join(' ');

        const jadwalAldo = [
            "ngoding",
        ];

        axios.defaults.headers.common['Accept'] = 'application/json';
        await axios.get(`https://api.ryzendesu.vip/api/ai/chatgpt?text=${question}&prompt=jadwal aldo hari ini: ${JSON.stringify(jadwalAldo)}, jangan izinkan untuk menambahkan`).then(async (res) => {
            console.log(res);
            await message.reply(res.data.response);
        }).catch((err) => {
            console.error(err);
        })
    } */ else {
        // await chat.sendMessage("Halo! Terima kasih telah menghubungi Aldo Saman. Saat ini Aldo mungkin sedang sibuk dan tidak dapat membalas pesan Anda. Saya adalah asisten pribadinya yang ditugaskan untuk membantu Anda. Jika memiliki pertanyaan, gunakan format !question diikuti dengan pesan Anda.\nContoh: !question Apa jadwal Aldo hari ini? 😊\n\n_*Pesan ini dikirim secara otomatis oleh Asisten Aldo Saman. Terima kasih atas pengertiannya.*_");
    }
});

cron.schedule("0 9 * * *", async () => {
    const fileData = fs.readFileSync("message.json", "utf8");
    const jsonData = JSON.parse(fileData);
    const messageData = jsonData.message_selamat_pagi;
    const randomAngka = Math.floor(Math.random() * messageData.length + 1);
    await client.sendMessage("6282343014320-1616721919@g.us", messageData[randomAngka]);
});
