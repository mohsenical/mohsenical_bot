const { client } = require("../servers/redis");

const { SourceLanguage, TargetLanguage } = require("../components/buttons");
const { selectEnginTranslate, selectSourseLanguage, selectTargetLanguage } = require("../utils/modulesActions");



//* start code...
exports.googleTranslateEngin = (ctx) => selectEnginTranslate(ctx, client, "زبان فعلی رو انتخاب کنید", SourceLanguage())

exports.microsoftTranslateEngin = (ctx) => selectEnginTranslate(ctx, client, "زبان فعلی رو انتخاب کنید", SourceLanguage())

exports.yandexTranslateEngin = (ctx) => selectEnginTranslate(ctx, client, "زبان فعلی رو انتخاب کنید", SourceLanguage())



exports.SourseLanguageHandeler = (ctx) => selectSourseLanguage(ctx, "زبان هدف را انتخاب کنید", TargetLanguage())
exports.TargetLanguageHandeler = (ctx) => selectTargetLanguage(ctx, "متن را وارد کنید ...")


exports.userText = async (ctx) => {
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

        const [lang, action] = await Promise.all([
            getRedisValue(`user:${chatId}:lang`),
            getRedisValue(`user:${chatId}:action`)
        ]);

        const data = {
            source: "fa",
            target: lang,
            text: userText
        }

        // const result = await translateFetched()


    } catch (err) {
        console.error("REDIS ERROR:", err);
    }

    return ctx.reply("تست دریافت شد");

    // await translateFetched()
}

