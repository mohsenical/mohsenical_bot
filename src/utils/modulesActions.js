const { client } = require("../servers/redis");

let selectEnginTranslate = async (ctx, client, message, buttons) => {
    const chatId = ctx.chat.id
    const command = ctx.callbackQuery.data


    await client.set(`user:${chatId}:action`, command)
    console.log(`user:${chatId}:action`, command);

    return ctx.editMessageText(message, buttons)
}

let selectSourseLanguage = async (ctx, message, buttons) => {
    const chatId = ctx.chat.id
    const command = ctx.callbackQuery.data

    await client.set(`user:${chatId}:sourseLang`, command)
    console.log(`user:${chatId}:sourseLang`, command);

    return ctx.editMessageText(message, buttons)
}

let selectTargetLanguage = async (ctx, message) => {
    const chatId = ctx.chat.id
    const command = ctx.callbackQuery.data

    await client.set(`user:${chatId}:TargetLang`, command)

    console.log(`user:${chatId}:TargetLang`, command);
    return ctx.editMessageText(message)
}


module.exports = {
    selectEnginTranslate,
    selectSourseLanguage,
    selectTargetLanguage
}