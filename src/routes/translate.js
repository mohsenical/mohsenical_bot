const { client } = require("../servers/redis");

const { SourceLanguage, TargetLanguage, backButtons } = require("../components/buttons");
const { selectEnginTranslate, selectSourseLanguage, selectTargetLanguage } = require("../utils/modulesActions");
const { translateFetched } = require("../utils/fetched");



//* start code...
const googleTranslateEngin = (ctx) => selectEnginTranslate(ctx, client, "زبان مبدا رو انتخاب کنید (🌐)", SourceLanguage())

const microsoftTranslateEngin = (ctx) => selectEnginTranslate(ctx, client, "زبان مبدا رو انتخاب کنید (🌐)", SourceLanguage())

const yandexTranslateEngin = (ctx) => selectEnginTranslate(ctx, client, "زبان مبدا رو انتخاب کنید (🌐)", SourceLanguage())



const sourseLanguageHandeler = (ctx) => selectSourseLanguage(ctx, "زبان مقصد را انتخاب کنید (🎯)", TargetLanguage())
const targetLanguageHandeler = (ctx) => selectTargetLanguage(ctx, "متن را وارد کنید ... (✍️)")


const userText = async (ctx) => {
    try {
        const userText = ctx.message.text;
        const chatId = ctx.chat.id

        const getRedisValue = (key) => {
            return new Promise((resolve, reject) => {
                client.get(key, (err, value) => {
                    if (err) return reject(err);
                    resolve(value);
                });
            });
        };

        const [engin, sourseLang, TargetLang] = await Promise.all([
            getRedisValue(`user:${chatId}:action`),
            getRedisValue(`user:${chatId}:sourseLang`),
            getRedisValue(`user:${chatId}:targetLang`)
        ]);

        const dataToTranslate = {
            source: sourseLang.split("_")[0],
            target: TargetLang.split("_")[0],
            text: userText
        }

        const result = await translateFetched(ctx, engin, dataToTranslate);

        console.log("message: ", result.message);
        console.log("result: ", result);


        if (result.status === 200) {
            return ctx.reply(
                `متن ترجمه‌شده:\n\n${result.result}`,
                backButtons()
            );
        } else {
            return ctx.reply(`خطا: ${result.message}`, backButtons());
        }

    } catch (err) {
        console.error("ERROR: ", err);
    }


    // await translateFetched()
}

module.exports = {
    googleTranslateEngin,
    microsoftTranslateEngin,
    yandexTranslateEngin,
    sourseLanguageHandeler,
    targetLanguageHandeler,
    userText
}
