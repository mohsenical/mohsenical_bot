const { googleDestinationLanguage } = require("../components/buttons");
const { client } = require("../servers/redis");

exports.googleTranslate = (ctx) => {
    const chatId = ctx.chat.id
    const command = ctx.callbackQuery.data


    client.set(`user:${chatId}:action`, command)

    ctx.editMessageText("زبان مورد نظر رو انتخاب کنید", googleDestinationLanguage())
}

exports.microsoftTranslate = (ctx) => {
    const chatId = ctx.chat.id
    const command = ctx.callbackQuery.data


    client.set(`user:${chatId}:action`, command)

    ctx.editMessageText("زبان مورد نظر رو انتخاب کنید", googleDestinationLanguage())
}

exports.yandexTranslate = (ctx) => {
    const chatId = ctx.chat.id
    const command = ctx.callbackQuery.data

    client.set(`user:${chatId}:action`, command)

    ctx.editMessageText("زبان مورد نظر رو انتخاب کنید", googleDestinationLanguage())
}

exports.selectFaLanguage = (ctx) => {
    const chatId = ctx.chat.id
    const command = ctx.callbackQuery.data

    client.set(`user:${chatId}:lang`, command)

    ctx.editMessageText("fa")
}


exports.selectEnLanguage = (ctx) => {
    ctx.editMessageText("en")
}
