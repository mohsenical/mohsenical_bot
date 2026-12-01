const { client } = require("../servers/redis");
const { backButtons, backButtonsTextToSpeech, allLanguagesTextToSpeech } = require("../components/buttons");
const { translateFetched } = require("../utils/translatefetched");
const { textToSpeechFetched } = require("../utils/textToSpeechFetched");

exports.userText = async (ctx) => {
    try {

        const chatId = ctx.chat.id;

        const action = await client.get(`user:${ctx.chat.id}:action`,);

        console.log(action);



        if (action === "translate") {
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
        } else if (action === "text_to_speech") {

            try {
                const userText = ctx.message.text;
                const chatId = ctx.chat.id;

                const [engin] = await Promise.all([
                    client.get(`user:${chatId}:actionTextToSpeech`)
                ]);

                console.log(engin);


                if (!engin) {
                    return ctx.editMessageText("لطفاً ابتدا موتور تبدیل متن به صدا را انتخاب کنید.", backButtonsTextToSpeech());
                }

                const enginToUse = engin === "google_text_to_speech" ? "google" : "microsoft";

                if (enginToUse === "google") {

                    ctx.editMessageText("لطفا زبان مورد نظر برای تبدیل متن به صدا را انتخاب کنید.", allLanguagesTextToSpeech());

                    const selectedLanguage = await client.get(`user:${chatId}:selectedLanguage`);

                    const dataToTextToSpeech = {
                        lang: selectedLanguage.split("_")[0],
                        text: userText
                    };

                    const { result } = await translateFetched(enginToUse, dataToTextToSpeech);

                    ctx.replyWithAudio({ source: Buffer.from(result, 'base64'), filename: 'output.mp3' }, backButtonsTextToSpeech());



                } else if (enginToUse === "microsoft") {
                    const dataToTextToSpeech = {
                        voice: "sample_text",
                        text: "Hello World!"
                    };
                }

                // await textToSpeechFetched(enginToUse, dataToTextToSpeech);

                return ctx.reply("متن شما با موفقیت به صدا تبدیل شد.", backButtonsTextToSpeech());
            } catch (error) {
                console.error("Error in userTextToSpeech:", error);
                return ctx.reply("متأسفانه در پردازش متن به صدا مشکلی پیش آمد. لطفاً دوباره تلاش کنید.", backButtonsTextToSpeech());
            }
        }

    } catch (err) {
        console.error("Translation Error:", err);

        return ctx.reply(
            "متأسفانه خطایی در پردازش درخواست رخ داد.",
            backButtons()
        );
    }
}