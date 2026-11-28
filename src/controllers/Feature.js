const { Markup } = require('telegraf');
const { selectEnginTranslate } = require('../components/buttons');


exports.translate = (ctx) => {
    ctx.reply("مترجم هوشمند شما؛ همیشه آماده، همیشه همراه :)", selectEnginTranslate)
}