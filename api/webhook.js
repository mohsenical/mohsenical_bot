// const { webhookCallback } = require('telegraf');
// const bot = require('../index');

// module.exports = webhookCallback(bot, 'https');

try {
    const bot = require('../index');

    module.exports = (req, res) => {
        res.status(200).send("bot loaded successFully")
    }

} catch (err) {
    module.exports = (req, res) => {
        res.status(500).send(err.stack || err.message)
    }
}

