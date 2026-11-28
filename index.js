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
    'socks://10.89.238.123:12334'
);

//*Token bot
const bot = new Telegraf(process.env.BOT_TOKEN, {
    telegram: {
        agent: agent
    }
});

//*start command
bot.start((ctx) => {
    ctx.reply('Welcome! I am your bot. How can I assist you today?', showMenuStartBot())
})

bot.action('about_me', (ctx) => {
    ctx.reply('I am a simple bot created to assist you with various tasks.');
});


bot.action('help_me', (ctx) => {
    ctx.reply('Here are some commands you can use:');
    ctx.reply('/start - Start the bot');
    ctx.reply('/about_me - Learn more about the bot');
    ctx.reply('/help - Show this help message');
});

bot.action('bot_Guide', (ctx) => {
    ctx.reply('راهنمای بات');
});

bot.action('translate', (ctx) => translateHandeler(ctx));


bot.action("google", (ctx) => googleTranslateEngin(ctx))
bot.action("microsoft", (ctx) => microsoftTranslateEngin(ctx))
bot.action("yandex", (ctx) => yandexTranslateEngin(ctx))


bot.action("fa_Source", (ctx) => SourseLanguageHandeler(ctx))
bot.action("en_Source", (ctx) => SourseLanguageHandeler(ctx))




bot.action("fa_Target", (ctx) => TargetLanguageHandeler(ctx))
bot.action("en_Target", (ctx) => TargetLanguageHandeler(ctx))



bot.on("text", (ctx) => userText(ctx))


bot.launch()

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));