const { Markup } = require('telegraf');

exports.translate = (ctx) => {
    ctx.reply("مترجم هوشمند شما؛ همیشه آماده، همیشه همراه :)",
        Markup.inlineKeyboard([
            [
                Markup.button.callback("ترجمه با Google", "google"),
                Markup.button.callback("ترجمه با Microsoft", "microsoft")
            ],
            [
                Markup.button.callback("ترجمه با Yandex", "yandex")
            ]
        ])
    );
}