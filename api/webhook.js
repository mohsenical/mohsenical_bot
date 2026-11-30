// const { webhookCallback } = require('telegraf');
// const bot = require('../index');

// module.exports = webhookCallback(bot, 'https');

const { Telegraf } = require("telegraf")


const bot = new Telegraf(process.env.BOT_TOKEN)

module.exports = (req, res) => {
    res.status(200).send("Telegraf initalized successfully !!")
}
