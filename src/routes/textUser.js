const { client } = require("../servers/redis");

const { backButtons } = require("../components/buttons");
const { translateFetched } = require("../utils/translatefetched");

const activeUsers = new Set();

exports.userText = async (ctx) => {
    try {
        const chatId = ctx.chat.id;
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
                await client.del(`user:${chatId}:action`);
                await client.del(`user:${chatId}:actionTranslate`);
                await client.del(`user:${chatId}:sourseLang`);
                await client.del(`user:${chatId}:targetLang`);

                return ctx.reply(
                    `متن ترجمه‌شده:\n\n${result.result}`,
                    backButtons()
                );
            }

            return ctx.reply(`خطا: ${result.message}`, backButtons());

        } catch (err) {
            console.error("Translation Error:", err);

            return ctx.reply(
                "متأسفانه خطایی در پردازش درخواست رخ داد.",
                backButtons()
            );
        }
    } catch (err) {
        console.error("Translation Error:", err);

        return ctx.reply(
            "متأسفانه خطایی در پردازش درخواست رخ داد.",
            backButtons()
        );
    }
}