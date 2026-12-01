
const { client } = require("../servers/redis");

const { SourceLanguage, TargetLanguage, backButtons } = require("../components/buttons");

const {
    selectEnginTranslate,
    selectSourseLanguage,
    selectTargetLanguage
} = require("../utils/modulesActions");

const { translateFetched } = require("../utils/translatefetched");

// Translation Engines
const googleTranslateEngin = (ctx) =>
    selectEnginTranslate(ctx, client, "زبان مبدا رو انتخاب کنید (🌐)", SourceLanguage());

const microsoftTranslateEngin = (ctx) =>
    selectEnginTranslate(ctx, client, "زبان مبدا رو انتخاب کنید (🌐)", SourceLanguage());

const yandexTranslateEngin = (ctx) =>
    selectEnginTranslate(ctx, client, "زبان مبدا رو انتخاب کنید (🌐)", SourceLanguage());

// Language Handlers
const sourseLanguageHandeler = (ctx) =>
    selectSourseLanguage(ctx, client, "زبان مقصد را انتخاب کنید (🎯)", TargetLanguage());

const targetLanguageHandeler = (ctx) =>
    selectTargetLanguage(ctx, client, "متن را وارد کنید ... (✍️)");

// User Text
const userText = async (ctx) => {
    try {
        const userText = ctx.message.text;
        const chatId = ctx.chat.id;

        const [engin, sourseLang, TargetLang] = await Promise.all([
            client.get(`user:${chatId}:actionTranslate`),
            client.get(`user:${chatId}:sourseLang`),
            client.get(`user:${chatId}:targetLang`)
        ]);

        if (!engin || !sourseLang || !TargetLang) {
            return ctx.reply("لطفاً ابتدا موتور ترجمه و زبان‌های موردنظر را انتخاب کنید.", backButtons());
        }

        const dataToTranslate = {
            source: sourseLang.split("_")[0],
            target: TargetLang.split("_")[0],
            text: userText
        };

        const result = await translateFetched(engin, dataToTranslate);

        if (result.status === 200) {
            return ctx.reply(
                `متن ترجمه‌شده:\n\n${result.result}`,
                backButtons()
            );

            await client.del(`user:${chatId}:actionTranslate`);
            await client.del(`user:${chatId}:sourseLang`);
            await client.del(`user:${chatId}:targetLang`);
        }

        return ctx.reply(`خطا: ${result.message}`, backButtons());

    } catch (err) {
        console.error("Translation Error:", err);

        return ctx.reply(
            "متأسفانه خطایی در پردازش درخواست رخ داد.",
            backButtons()
        );
    }
};

module.exports = {
    googleTranslateEngin,
    microsoftTranslateEngin,
    yandexTranslateEngin,
    sourseLanguageHandeler,
    targetLanguageHandeler,
    userText
};
