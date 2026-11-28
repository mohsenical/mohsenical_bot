const { Telegraf, Markup } = require('telegraf');
const { SocksProxyAgent } = require('socks-proxy-agent');
const client = require("./src/servers/redis")
require('dotenv').config();



const { translateHandeler } = require('./src/feature');
const { selectEnginTranslate } = require('./src/components/buttons');
const {
    googleTranslate,
    microsoftTranslate,
    yandexTranslate,
    selectFaLanguage,
    selectEnLanguage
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
    ctx.reply('Welcome! I am your bot. How can I assist you today?', selectEnginTranslate())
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

bot.action('translate', (ctx) => translateHandeler);



bot.action("google", (ctx) => googleTranslate(ctx))
bot.action("microsoft", (ctx) => microsoftTranslate(ctx))
bot.action("yandex", (ctx) => yandexTranslate(ctx))



bot.action("fa", (ctx) => selectFaLanguage(ctx))
bot.action("en", (ctx) => selectEnLanguage(ctx))


bot.launch()

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));