const enginTranslateModules = (ctx, client, message, buttons) => {
    const chatId = ctx.chat.id
    const command = ctx.callbackQuery.data


    client.set(`user:${chatId}:action`, command)

    return ctx.editMessageText(message, buttons)
}

const selectLangModules = (ctx, client, message) => {
    const chatId = ctx.chat.id
    const command = ctx.callbackQuery.data

    console.log(command);


    client.set(`user:${chatId}:lang`, command)

    return ctx.editMessageText(message)
}

module.exports = { enginTranslateModules, selectLangModules }