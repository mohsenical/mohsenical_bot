const { selectEnginTextToSpeechBtns, backButtonsTextToSpeech } = require("../components/buttons");
const { selectEnginTextToSpeech } = require("../utils/modulesActions");
const { client } = require("../servers/redis");

exports.googleTextToSpeechEngin = (ctx) =>
    selectEnginTextToSpeech(ctx, client, "متنی که میخواهید به صدا تبدیل شود را وارد کنید.", backButtonsTextToSpeech());


exports.microsoftTextToSpeechEngin = (ctx) =>
    selectEnginTextToSpeech(ctx, client, "متنی که میخواهید به صدا تبدیل شود را وارد کنید.", backButtonsTextToSpeech());

exports.userTextToSpeech = async (ctx) => {
    try {
        const userText = ctx.message.text;
        const chatId = ctx.chat.id;

        const [engin] = await Promise.all([
            client.get(`user:${chatId}:actionTextToSpeech`)
        ]);

        console.log(engin);


        if (!engin) {
            return ctx.reply("لطفاً ابتدا موتور تبدیل متن به صدا را انتخاب کنید.", backButtonsTextToSpeech());
        }

        const enginToUse = engin === "google_text_to_speech" ? "google" : "microsoft";

        if (enginToUse === "google") {
            const dataToTextToSpeech = {
                lang: "en",
                text: userText
            };
        } else if (enginToUse === "microsoft") {
            const dataToTextToSpeech = {
                voice: "sample_text",
                text: "Hello World!"
            };
        }

        await textToSpeechFetched(enginToUse, dataToTextToSpeech);

        return ctx.reply("متن شما با موفقیت به صدا تبدیل شد.", backButtonsTextToSpeech());
    } catch (error) {
        console.error("Error in userTextToSpeech:", error);
        return ctx.reply("متأسفانه در پردازش متن به صدا مشکلی پیش آمد. لطفاً دوباره تلاش کنید.", backButtonsTextToSpeech());
    }
}


