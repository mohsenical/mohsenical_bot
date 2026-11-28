const { backButtons } = require("../components/buttons");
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

    await client.set(`user:${chatId}:targetLang`, command)

    console.log(`user:${chatId}:targetLang`, command);

    const getRedisValue = (key) => {
        return new Promise((resolve, reject) => {
            client.get(key, (err, value) => {
                if (err) return reject(err);
                resolve(value);
            });
        });
    };

    const [sourseLang, TargetLang] = await Promise.all([
        getRedisValue(`user:${chatId}:sourseLang`),
        getRedisValue(`user:${chatId}:targetLang`)
    ]);

    if (sourseLang.split("_")[0] === TargetLang.split("_")[0]) {
        return ctx.reply("توجه کنید !! زبان مورد نظر با زبان هدف نباید یکی باشد :((", backButtons())
    }

    return ctx.editMessageText(message)
}


module.exports = {
    selectEnginTranslate,
    selectSourseLanguage,
    selectTargetLanguage
}