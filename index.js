const { Telegraf, Markup } = require('telegraf');
const { SocksProxyAgent } = require('socks-proxy-agent');
const client = require("./src/servers/redis")
require('dotenv').config();



const { translateHandeler } = require('./src/feature');
const { showMenuStartBot } = require('./src/components/buttons');

const { selectSourseLanguage, selectTargetLanguage } = require('./src/utils/modulesActions');

const {
    googleTranslateEngin,
    microsoftTranslateEngin,
    yandexTranslateEngin,
    SourseLanguageHandeler,
    TargetLanguageHandeler,
    userText
} = require('./src/routes/translate');


//*agent
const agent = new SocksProxyAgent(
    'socks://127.0.0.1:12334'
);

//*Token bot
const bot = new Telegraf(process.env.BOT_TOKEN, {
    telegram: {
        agent: agent
    }
});

const languages = ["fa", "en", "ar", "pt", "fr", "de", "es", "ru", "it", "zh", "ja", "ko", "hi", "tr", "nl"]

//*start command
bot.start((ctx) => {
    ctx.reply(`👋 به ربات ما خوش آمدید!

✨ اینجا مجموعه‌ای از ابزارها و قابلیت‌های کاربردی در اختیار شما قرار گرفته تا تجربه‌ای ساده، سریع و لذت‌بخش داشته باشید.

🚀 ما همیشه در تلاشیم تا امکانات جدید و کاربردی‌تری به ربات اضافه کنیم.

💡 برای شروع، کافی است یکی از گزینه‌های زیر را انتخاب کنید.

🌱 از همراهی شما سپاسگزاریم!`, showMenuStartBot())
})

bot.action('about_me', (ctx) => {
    ctx.editMessageText(`👨‍💻 Mohsen Peighami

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

bot.action('help_me', (ctx) => {
    ctx.editMessageText(`📖 راهنمای استفاده از ربات

🌐 راهنمای بخش ترجمه (Translate)

برای ترجمه متن، مراحل زیر را دنبال کنید:

۱. انتخاب گزینه Translate

ابتدا روی دکمه Translate کلیک کنید تا فهرستی از موتورهای ترجمه برای شما نمایش داده شود.

۲. انتخاب موتور ترجمه

موتور ترجمه موردنظر خود را از میان گزینه‌های موجود، مانند Google، Microsoft یا Yandex انتخاب کنید.

۳. انتخاب زبان‌ها

پس از انتخاب موتور ترجمه، ابتدا زبان فعلی متن (زبان مبدأ) و سپس زبان موردنظر برای ترجمه (زبان مقصد) را انتخاب کنید.

۴. دریافت ترجمه

در مرحله آخر، متن موردنظر خود را ارسال کنید تا ربات آن را ترجمه کرده و نتیجه را برای شما نمایش دهد.` , showMenuStartBot());
});

bot.action('translate', (ctx) => translateHandeler(ctx));


bot.action("google", (ctx) => googleTranslateEngin(ctx))
bot.action("microsoft", (ctx) => microsoftTranslateEngin(ctx))
bot.action("yandex", (ctx) => yandexTranslateEngin(ctx))

languages.forEach(lang => bot.action(`${lang}_Source`, ctx => SourceLanguageHandeler(ctx)));
languages.forEach(lang => bot.action(`${lang}_Target`, ctx => TargetLanguageHandeler(ctx)));


bot.action("fa_Target", (ctx) => TargetLanguageHandeler(ctx))
bot.action("en_Target", (ctx) => TargetLanguageHandeler(ctx))
bot.action("ar_Target", (ctx) => TargetLanguageHandeler(ctx))
bot.action("pt_Target", (ctx) => TargetLanguageHandeler(ctx))
bot.action("fr_Target", (ctx) => TargetLanguageHandeler(ctx))
bot.action("de_Target", (ctx) => TargetLanguageHandeler(ctx))
bot.action("es_Target", (ctx) => TargetLanguageHandeler(ctx))
bot.action("ru_Target", (ctx) => TargetLanguageHandeler(ctx))
bot.action("it_Target", (ctx) => TargetLanguageHandeler(ctx))
bot.action("zh_Target", (ctx) => TargetLanguageHandeler(ctx))
bot.action("ja_Target", (ctx) => TargetLanguageHandeler(ctx))
bot.action("ko_Target", (ctx) => TargetLanguageHandeler(ctx))
bot.action("hi_Target", (ctx) => TargetLanguageHandeler(ctx))
bot.action("tr_Target", (ctx) => TargetLanguageHandeler(ctx))
bot.action("nl_Target", (ctx) => TargetLanguageHandeler(ctx))




bot.on("text", (ctx) => userText(ctx))


bot.launch()

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));