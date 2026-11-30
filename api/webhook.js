// const { webhookCallback } = require('telegraf');
// const bot = require('../index');

// module.exports = webhookCallback(bot, 'https');

module.exports = (req, res) => {
    const telegraf = require('telegraf');

    res.status(200).json({
        version: require('telegraf/package.json').version,
        webhookCallbackType: typeof telegraf.webhookCallback,
        node: process.version
    });
};
