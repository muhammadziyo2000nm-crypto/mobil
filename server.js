const express = require("express");
const path = require("path");
const TelegramBot = require("node-telegram-bot-api");

const app = express();
const PORT = process.env.PORT || 3000;
const BOT_TOKEN = process.env.BOT_TOKEN;
const APP_URL = process.env.APP_URL; // Masalan: https://sizning-app.up.railway.app

app.use(express.static(path.join(__dirname, "public")));

app.get("/health", (req, res) => res.send("OK"));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

if (BOT_TOKEN && APP_URL) {
  const bot = new TelegramBot(BOT_TOKEN, { polling: true });

  bot.onText(/\/start/, (msg) => {
    bot.sendMessage(msg.chat.id, "O‘yinni boshlash uchun tugmani bosing:", {
      reply_markup: {
        inline_keyboard: [
          [{ text: "O‘yinni ochish", web_app: { url: APP_URL } }]
        ]
      }
    });
  });
} else {
  console.log("BOT_TOKEN yoki APP_URL o‘rnatilmagan.");
}
