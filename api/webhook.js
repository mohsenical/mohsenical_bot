// const { webhookCallback } = require('telegraf');
// const bot = require('../index');

// module.exports = webhookCallback(bot, 'https');

module.exports = (req, res) => {
    res.status(200).send("webhook API is working!")
}