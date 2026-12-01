const { Markup } = require("telegraf");
const { client } = require("../servers/redis");
const path = require("path");
const os = require("os");
const fs = require("fs");

const { backButtons, backButtonsTextToSpeech, allLanguagesTextToSpeech } = require("../components/buttons");
const { translateFetched } = require("../utils/translatefetched");
const { textToSpeechFetched } = require("../utils/textToSpeechFetched");
const { generateVoice } = require("../utils/ttsServise");

const activeUsers = new Set();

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

exports.userText = async (ctx) => {
    try {

        const chatId = ctx.chat.id;

        const action = await client.get(`user:${ctx.chat.id}:action`,);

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
            const userId = ctx.from.id;
            const text = ctx.message.text;

            try {
                const gender = await client.get(`tts:${userId}:gender`);
                const language = await client.get(`tts:${userId}:language`);

                if (!gender || !language) {
                    await ctx.reply(
                        "لطفاً ابتدا جنسیت صدا و زبان مورد نظر خود را انتخاب کنید."
                    );
                    return;
                }

                if (!text.trim()) {
                    await ctx.reply("لطفاً متنی برای تبدیل به صوت ارسال کنید.");
                    return;
                }

                if (text.length > 1000) {
                    await ctx.reply(
                        "متن ارسالی بیش از حد طولانی است. لطفاً متنی کوتاه‌تر ارسال کنید."
                    );
                    return;
                }

                // Select the appropriate voice
                const voice = voices[language]?.[gender];

                if (!voice) {
                    await ctx.reply("تنظیمات صدا یا زبان معتبر نیست.");
                    return;
                }

                const lang = language === "fa" ? "fa-IR" : "en-US";

                // Temporary output file
                const outputPath = path.join(
                    os.tmpdir(),
                    `tts_${userId}_${Date.now()}.mp3`
                );

                await ctx.reply("در حال تولید صوت، لطفاً صبر کنید...");

                try {
                    await generateVoice(text, voice, lang, outputPath);

                    await ctx.replyWithAudio({
                        source: outputPath,
                        filename: "generated_audio.mp3"
                    });

                    // Clear user settings after successful conversion
                    await client.del(`tts:${userId}:gender`);
                    await client.del(`tts:${userId}:language`);

                } finally {
                    // Remove temporary audio file
                    await fs.unlink(outputPath).catch(() => { });
                }

            } catch (error) {
                console.error("TTS Error:", error);
                console.error("Error Message:", error.message);

                await ctx.reply(
                    "خطا در تولید صوت. لطفاً دوباره امتحان کنید."
                );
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