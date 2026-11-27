const { googleDestinationLanguage } = require("../components/buttons");

exports.googleTranslate = (ctx) => {
    const chatId = ctx.chat.id

    ctx.editMessageText("زبان مورد نظر رو انتخاب کنید", googleDestinationLanguage())
}

exports.microsoftTranslate = (ctx) => {
    const chatId = ctx.chat.id

    ctx.editMessageText("زبان مورد نظر رو انتخاب کنید", googleDestinationLanguage())
}

exports.yandexTranslate = (ctx) => {
    const chatId = ctx.chat.id

    ctx.editMessageText("زبان مورد نظر رو انتخاب کنید", googleDestinationLanguage())
}