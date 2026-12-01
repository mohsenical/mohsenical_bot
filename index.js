require('dotenv').config();
const { Telegraf, Markup } = require('telegraf');

const { translateHandeler, textToSpeechHandeler } = require('./src/feature/index');
const { showMenuStartBot } = require('./src/components/buttons');

const {
    googleTranslateEngin,
    microsoftTranslateEngin,
    yandexTranslateEngin,
    sourseLanguageHandeler,
    targetLanguageHandeler,
} = require('./src/routes/translate');

const {
    googleTextToSpeechEngin,
    microsoftTextToSpeechEngin,
    enterTextToSpeech,
    selectVoice,
    selectLanguage,
} = require('./src/routes/textToSpeech');

const { userText } = require('./src/routes/textUser');


// Redis Client
const { client } = require("./src/servers/redis");
const { selectTextToSpeechLanguage } = require('./src/utils/modulesActions');

async function redisConnection() {
    try {
        await client.set("foo", "bar");

        const result = await client.get("foo");

        console.log("Redis Connected Successfully!");
        console.log("Result:", result);

    } catch (error) {
        console.error("Redis Error:", error);
    }
}

redisConnection()

const bot = new Telegraf(process.env.BOT_TOKEN);

const languages = [
    "fa", "en", "ar", "pt", "fr",
    "de", "es", "ru", "it", "zh",
    "ja", "ko", "hi", "tr", "nl"
];

// Start Command
bot.start((ctx) => {
    return ctx.reply(`👋 به ربات ما خوش آمدید!

✨ اینجا مجموعه‌ای از ابزارها و قابلیت‌های کاربردی در اختیار شما قرار گرفته تا تجربه‌ای ساده، سریع و لذت‌بخش داشته باشید.

🚀 ما همیشه در تلاشیم تا امکانات جدید و کاربردی‌تری به ربات اضافه کنیم.

💡 برای شروع، کافی است یکی از گزینه‌های زیر را انتخاب کنید.

🌱 از همراهی شما سپاسگزاریم!`, showMenuStartBot());
});

// About Me
bot.action('about_me', (ctx) => {
    return ctx.editMessageText(`👨‍💻 Mohsen Peighami

🚀 MERN Stack Developer | UI/UX Enthusiast

سلام! من محسن پیغامی هستم، توسعه‌دهنده وب با بیش از ۵ سال تجربه برنامه‌نویسی. علاقه‌مند به ساخت وب‌سایت‌ها و اپلیکیشن‌های مدرن، طراحی رابط کاربری زیبا و خلق تجربه‌های کاربری جذاب هستم.

💻 مهارت‌ها

Front-End: HTML, CSS, JavaScript, React, Next.js, Tailwind, Three.js

Back-End: Node.js, Express.js, MongoDB, MySQL

Telegram Bots: Telegraf, Node Telegram Bot API

📍 Location: Urmia, Iran
🎂 Birthday: 16 May

🔗 ارتباط با من

GitHub: [https://github.com/mohsenical]

Telegram: [@Mohsenpeighami]

Phone: [0914-545-0730]

✨ همیشه مشتاق یادگیری، تجربه تکنولوژی‌های جدید و ساخت ایده‌های خلاقانه هستم.

❤️ ممنون از همراهی شما!`, showMenuStartBot());
});

// Help
bot.action('help_me', (ctx) => {
    return ctx.editMessageText(`📖 راهنمای استفاده از ربات

🌐 راهنمای بخش ترجمه (Translate)

برای ترجمه متن، مراحل زیر را دنبال کنید:

۱. انتخاب گزینه Translate

ابتدا روی دکمه Translate کلیک کنید تا فهرستی از موتورهای ترجمه برای شما نمایش داده شود.

۲. انتخاب موتور ترجمه

موتور ترجمه موردنظر خود را از میان گزینه‌های موجود، مانند Google، Microsoft یا Yandex انتخاب کنید.

۳. انتخاب زبان‌ها

پس از انتخاب موتور ترجمه، ابتدا زبان فعلی متن (زبان مبدأ) و سپس زبان موردنظر برای ترجمه (زبان مقصد) را انتخاب کنید.

۴. دریافت ترجمه

در مرحله آخر، متن موردنظر خود را ارسال کنید تا ربات آن را ترجمه کرده و نتیجه را برای شما نمایش دهد.`, showMenuStartBot());
});

// Translation Menu
bot.action('translate', (ctx) => translateHandeler(ctx));

// ================================
// Translate 
// ================================

// Translation Engines
bot.action('google', (ctx) => googleTranslateEngin(ctx));
bot.action('microsoft', (ctx) => microsoftTranslateEngin(ctx));
bot.action('yandex', (ctx) => yandexTranslateEngin(ctx));

// Target Languages
languages.forEach(lang => {
    bot.action(`${lang}_Target`, (ctx) => targetLanguageHandeler(ctx));
});

// Source Languages
languages.forEach(lang => {
    bot.action(`${lang}_Source`, (ctx) => sourseLanguageHandeler(ctx));
});

// User Text
bot.on('text', (ctx) => userText(ctx));

// ================================
// TTS 
// ================================


//text_to_speech menu
bot.action('text_to_speech', (ctx) => textToSpeechHandeler(ctx));

// Text-to-Speech Engines
bot.action(["manVoice", "womanVoice"], async (ctx) => selectVoice(ctx));

bot.action(["fa_Persian", "en_English"], async (ctx) => selectLanguage(ctx));

languages.forEach(lang => {
    bot.action(`${lang}_TextToSpeech`, (ctx) => enterTextToSpeech(ctx));
});

bot.on('text', (ctx) => userText(ctx));

bot.catch((error, ctx) => {
    console.error("Bot Error:", error);
});


module.exports = bot;
