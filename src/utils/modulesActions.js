
const { backButtons } = require("../components/buttons");

const selectEnginTranslate = async (ctx, client, message, buttons) => {
    const chatId = ctx.chat.id;
    const command = ctx.callbackQuery.data;

    await client.set(`user:${chatId}:action`, "translate");
    await client.set(`user:${chatId}:actionTranslate`, command);

    return ctx.editMessageText(message, buttons);
};

const selectSourseLanguage = async (ctx, client, message, buttons) => {
    const chatId = ctx.chat.id;
    const command = ctx.callbackQuery.data;

    await client.set(`user:${chatId}:sourseLang`, command);

    return ctx.editMessageText(message, buttons);
};

const selectTargetLanguage = async (ctx, client, message) => {
    const chatId = ctx.chat.id;
    const command = ctx.callbackQuery.data;

    const sourseLang = await client.get(`user:${chatId}:sourseLang`);

    if (!sourseLang) {
        return ctx.reply("ابتدا زبان مبدأ را انتخاب کنید.", backButtons());
    }

    if (sourseLang.split("_")[0] === command.split("_")[0]) {
        return ctx.reply(
            "⚠️ زبان مبدأ و مقصد نمی‌توانند یکسان باشند.",
            backButtons()
        );
    }

    await client.set(`user:${chatId}:targetLang`, command);

    return ctx.editMessageText(message);
};

const selectEnginTextToSpeech = async (ctx, client, message, buttons) => {
    const chatId = ctx.chat.id;
    const command = ctx.callbackQuery.data;

    await client.set(`user:${chatId}:action`, "text_to_speech");
    await client.set(`user:${chatId}:actionTextToSpeech`, command);

    return ctx.editMessageText(message, buttons);
};

const selectTextToSpeechLanguage = async (ctx, client, message, buttons) => {
    const chatId = ctx.chat.id;
    const command = ctx.callbackQuery.data;

    await client.set(`user:${chatId}:langTextToSpeech`, command);

    return ctx.editMessageText(message, buttons);
};

module.exports = {
    selectEnginTranslate,
    selectSourseLanguage,
    selectTargetLanguage,
    selectEnginTextToSpeech,
    selectTextToSpeechLanguage
};
