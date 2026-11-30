const { Markup } = require("telegraf")

const showMenuStartBot = () => {
    return Markup.inlineKeyboard([
        [
            Markup.button.callback('Translator (ترجمه)', 'translate'),
        ],
        [
            Markup.button.callback('About Me', 'about_me'),
            Markup.button.callback('Help', 'help_me')
        ],
        [
            Markup.button.callback('کار با ربات', 'bot_Guide')
        ],
    ])
}

const selectEnginTranslate = () => {
    return Markup.inlineKeyboard([
        [
            Markup.button.callback("ترجمه با Google (🌐)", "google"),
            Markup.button.callback("ترجمه با Microsoft (🌐)", "microsoft")
        ],
        [
            Markup.button.callback("ترجمه با Yandex (🌐)", "yandex")
        ],
    ])
}

const SourceLanguage = () => {
    return Markup.inlineKeyboard([
        [
            Markup.button.callback("فارسی", "fa_Source"),
            Markup.button.callback("انگلیسی", "en_Source"),
        ],
        [
            Markup.button.callback("عربی", "en_Source"),
        ]
    ])
}

const TargetLanguage = () => {
    return Markup.inlineKeyboard([
        [
            Markup.button.callback("فارسی", "fa_Target"),
            Markup.button.callback("انگلیسی", "en_Target"),
        ],
    ])
}

const backButtons = () => {
    return Markup.inlineKeyboard([
        [
            Markup.button.callback("برگشت", "translate"),
            Markup.button.callback("بیشتر بخوانید", "bot_Guide"),
        ],
    ])
}

module.exports = {
    showMenuStartBot,
    selectEnginTranslate,
    SourceLanguage,
    TargetLanguage,
    backButtons
}