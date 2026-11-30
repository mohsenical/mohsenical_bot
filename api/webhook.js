const { webhookCallback } = require('telegraf');
const bot = require('../bot');

module.exports = webhookCallback(bot, 'https');