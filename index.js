const { Telegraf, Markup } = require('telegraf');
const { homeMenu } = require('./public/components/inlineKeyboards');

//*Token bot
const bot = new Telegraf("9034051224:AAGB0uvQT5gK_B1XUs9Xb6tbd8byL8EAlL8")

//*start command
bot.start((ctx) => {
    ctx.reply('Welcome! I am your bot. How can I assist you today?',
        Markup.inlineKeyboard(
            [
                [
                    Markup.button.callback('Translate', 'translate'),
                ],
                [
                    Markup.button.callback('About Me', 'about_me'),
                    Markup.button.callback('Help', '/help')
                ],
            ]
        )
    )
})

bot.command('about_me', (ctx) => {
    ctx.reply('I am a simple bot created to assist you with various tasks.');
});

bot.command('help', (ctx) => {
    ctx.reply('Here are some commands you can use:');
    ctx.reply('/start - Start the bot');
    ctx.reply('/about_me - Learn more about the bot');
    ctx.reply('/help - Show this help message');
});

bot.command('translate', (ctx) => {
    ctx.reply('Please provide the text you would like to translate.');
});

bot.launch()