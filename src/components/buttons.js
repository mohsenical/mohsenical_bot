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
        ]
    ])
}

const googleDestinationLanguage = () => {
    return Markup.inlineKeyboard([
        [
            Markup.button.callback("فارسی", "fa"),
            Markup.button.callback("انگلیسی", "en"),
        ]
    ])
}

const microsoftDestinationLanguage = () => {
    return Markup.inlineKeyboard([
        [
            Markup.button.callback("فارسی", "fa"),
            Markup.button.callback("انگلیسی", "en"),
        ],
        [
            Markup.button.callback("عربی", "fa"),
        ],
    ])
}


const yandexDestinationLanguage = () => {
    return Markup.inlineKeyboard([
        [
            Markup.button.callback("فارسی", "fa"),
            Markup.button.callback("انگلیسی", "en"),
        ],
        [
            Markup.button.callback("پرتقالی", "fa"),
            Markup.button.callback("عربی", "en"),
        ],
    ])
}



module.exports = {
    googleDestinationLanguage,
    showMenuStartBot,
    selectEnginTranslate,
    microsoftDestinationLanguage,
    yandexDestinationLanguage
}