const { Telegraf, Markup } = require('telegraf');
const { SocksProxyAgent } = require('socks-proxy-agent');
const client = require("./src/servers/redis")
require('dotenv').config();



const { translate } = require('./src/controllers/Feature');
const { googleTranslate, microsoftTranslate, yandexTranslate } = require('./src/routes/translate');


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
    ctx.reply('Welcome! I am your bot. How can I assist you today?',
        Markup.inlineKeyboard([
            [
                Markup.button.callback('Translator (ترجمه)', 'translate'),
            ],
            [
                Markup.button.callback('About Me', 'about_me'),
                Markup.button.callback('Help', 'help_me')
            ],
        ]))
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

bot.action('translate', (ctx) => translate(ctx));



bot.action("google", googleTranslate)
bot.action("microsoft", microsoftTranslate)
bot.action("yandex", yandexTranslate)



bot.action("en", (ctx) => {
    ctx.editMessageText("en")
})
bot.action("fa", (ctx) => {
    ctx.editMessageText("fa")
})


bot.launch()

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));