// File System
const fs = require("fs");

exports.execute = async (message) => {
    const fileData = fs.readFileSync("./database/message.json", "utf8");
    const jsonData = JSON.parse(fileData);
    const messageData = jsonData.message_motivasi;
    const randomAngka = Math.floor(Math.random() * messageData.length + 1);
    await message.reply(messageData[randomAngka]);
};