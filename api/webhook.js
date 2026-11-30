const { webhookCallback } = require('telegraf');
const bot = require('../index');

module.exports = webhookCallback(bot, 'https');


