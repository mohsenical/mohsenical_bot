const { Markup } = require("telegraf")

const googleDestinationLanguage = () => {
    return Markup.inlineKeyboard([
        [
            Markup.button.callback("فارسی", "fa"),
            Markup.button.callback("انگلیسی", "en"),
        ]
    ])
}


module.exports = { googleDestinationLanguage }