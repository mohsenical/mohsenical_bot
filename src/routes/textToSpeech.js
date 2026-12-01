const { Markup } = require("telegraf");

const { selectEnginTextToSpeechBtns, backButtonsTextToSpeech, allLanguagesTextToSpeech } = require("../components/buttons");
const { selectEnginTextToSpeech, selectTextToSpeechLanguage } = require("../utils/modulesActions");
const { client } = require("../servers/redis");

const voices = {
    fa: {
        male: "fa-IR-FaridNeural",
        female: "fa-IR-DilaraNeural"
    },
    en: {
        male: "en-US-GuyNeural",
        female: "en-US-JennyNeural"
    }
};

const languages = {
    fa_Persian: {
        code: "fa",
        lang: "fa-IR"
    },
    en_English: {
        code: "en",
        lang: "en-US"
    }
};

const selectVoice = async (ctx) => {
    await ctx.answerCbQuery();

    const gender =
        ctx.callbackQuery.data === "manVoice"
            ? "male"
            : "female";

    const userId = ctx.from.id;

    await client.set(`tts:${userId}:gender`, gender);

    await client.del(`tts:${userId}:language`);

    await ctx.reply(
        "لطفاً زبان مورد نظر خود را انتخاب کنید:",
        Markup.inlineKeyboard([
            [
                Markup.button.callback("فارسی", "fa_Persian")
            ],
            [
                Markup.button.callback("English", "en_English")
            ]
        ])
    );
}

const selectLanguage = async (ctx) => {
    await ctx.answerCbQuery();

    const userId = ctx.from.id;

    const selectedLanguage =
        languages[ctx.callbackQuery.data];

    await client.set(
        `tts:${userId}:language`,
        selectedLanguage.code
    );

    const message =
        selectedLanguage.code === "fa"
            ? "شما زبان فارسی را انتخاب کردید. لطفاً متن خود را ارسال کنید."
            : "You selected English. Please send your text.";

    await ctx.reply(message);
}

module.exports = { selectVoice, selectLanguage };





