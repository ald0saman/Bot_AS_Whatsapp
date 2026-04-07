exports.execute = async (message, args, db) => {
    if (args[1] === "add") {

        // Gabungkan args menjadi satu string lagi (tanpa prefix command)
        const full = args.slice(2).join(" "); 
        // Contoh: '"abdul pangge" "baru mo kalah"'

        // Regex untuk mengambil dua string dalam tanda kutip
        const match = full.match(/"([^"]+)"\s+"([^"]+)"/);

        if (!match) {
            return message.reply('HELP: !keyword add "keyword" "reply"');
        }

        const keyword = match[1];
        const reply = match[2];

        if (keyword.length > 255) return message.reply("❌ Keyword tidak boleh lebih dari 255 karakter.");
        if (reply.length > 255) return message.reply("❌ Reply tidak boleh lebih dari 255 karakter.");

        db.query(
            "INSERT INTO chat_keyword (keyword, reply) VALUES (?, ?)",
            [keyword, reply],
            (err) => {
                if (err) {
                    console.log(err);
                    return message.reply("❌ Terjadi kesalahan pada database.");
                }

                message.reply("✅ Keyword berhasil ditambahkan.");
            }
        );
    }
};