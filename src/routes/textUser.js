const { client } = require("../servers/redis");
const { backButtons, backButtonsTextToSpeech, allLanguagesTextToSpeech } = require("../components/buttons");
const { translateFetched } = require("../utils/translatefetched");
const { textToSpeechFetched } = require("../utils/textToSpeechFetched");

// exports.userText = async (ctx) => {
//     try {

//         const chatId = ctx.chat.id;

//         const action = await client.get(`user:${ctx.chat.id}:action`,);

//         console.log(action);



//         if (action === "translate") {
//             try {
//                 const userText = ctx.message.text;
//                 const chatId = ctx.chat.id;

//                 const [engin, sourseLang, TargetLang] = await Promise.all([
//                     client.get(`user:${chatId}:actionTranslate`),
//                     client.get(`user:${chatId}:sourseLang`),
//                     client.get(`user:${chatId}:targetLang`)
//                 ]);

//                 if (!engin || !sourseLang || !TargetLang) {
//                     return ctx.reply("لطفاً ابتدا موتور ترجمه و زبان‌های موردنظر را انتخاب کنید.", backButtons());
//                 }

//                 const dataToTranslate = {
//                     source: sourseLang.split("_")[0],
//                     target: TargetLang.split("_")[0],
//                     text: userText
//                 };

//                 const result = await translateFetched(engin, dataToTranslate);

//                 if (result.status === 200) {
//                     await client.del(`user:${chatId}:action`);
//                     await client.del(`user:${chatId}:actionTranslate`);
//                     await client.del(`user:${chatId}:sourseLang`);
//                     await client.del(`user:${chatId}:targetLang`);

//                     return ctx.reply(
//                         `متن ترجمه‌شده:\n\n${result.result}`,
//                         backButtons()
//                     );
//                 }

//                 return ctx.reply(`خطا: ${result.message}`, backButtons());

//             } catch (err) {
//                 console.error("Translation Error:", err);

//                 return ctx.reply(
//                     "متأسفانه خطایی در پردازش درخواست رخ داد.",
//                     backButtons()
//                 );
//             }
//         } else if (action === "text_to_speech") {
//             const userId = ctx.from.id;
//             const text = ctx.message.text;

//             // Ignore commands
//             if (text.startsWith("/")) return;

//             // Prevent simultaneous requests
//             if (activeUsers.has(userId)) {
//                 await ctx.reply(
//                     "درخواست قبلی شما هنوز در حال پردازش است. لطفاً صبر کنید."
//                 );
//                 return;
//             }

//             try {
//                 const gender = await client.get(
//                     `tts:${userId}:gender`
//                 );

//                 const language = await client.get(
//                     `tts:${userId}:language`
//                 );

//                 if (!gender || !language) {
//                     await ctx.reply(
//                         "لطفاً ابتدا جنسیت صدا و زبان مورد نظر خود را انتخاب کنید."
//                     );
//                     return;
//                 }

//                 if (!text.trim()) {
//                     await ctx.reply("لطفاً متنی برای تبدیل به صوت ارسال کنید.");
//                     return;
//                 }

//                 if (text.length > 1000) {
//                     await ctx.reply(
//                         "متن ارسالی بیش از حد طولانی است. حداکثر طول متن ۱۰۰۰ کاراکتر است."
//                     );
//                     return;
//                 }

//                 // Request cooldown
//                 const now = Date.now();

//                 const lastRequest = lastRequests.get(userId) || 0;

//                 const remainingTime =
//                     REQUEST_COOLDOWN - (now - lastRequest);

//                 if (remainingTime > 0) {
//                     await ctx.reply(
//                         `لطفاً ${Math.ceil(remainingTime / 1000)} ثانیه صبر کنید و دوباره تلاش کنید.`
//                     );
//                     return;
//                 }

//                 // Select voice
//                 const voice = voices[language]?.[gender];

//                 if (!voice) {
//                     await ctx.reply("تنظیمات صدا یا زبان معتبر نیست.");
//                     return;
//                 }

//                 const lang =
//                     language === "fa" ? "fa-IR" : "en-US";

//                 // Temporary file path
//                 const outputPath = path.join(
//                     os.tmpdir(),
//                     `tts_${userId}_${Date.now()}.mp3`
//                 );

//                 activeUsers.add(userId);
//                 lastRequests.set(userId, now);

//                 try {
//                     await ctx.reply(
//                         "در حال تولید صوت، لطفاً صبر کنید..."
//                     );

//                     // Generate audio
//                     await generateVoice(
//                         text,
//                         voice,
//                         lang,
//                         outputPath
//                     );

//                     // Send audio
//                     await ctx.replyWithAudio({
//                         source: outputPath,
//                         filename: "generated_audio.mp3"
//                     });

//                     // Clear settings only after successful delivery
//                     await client.del(
//                         `tts:${userId}:gender`,
//                         `tts:${userId}:language`
//                     );

//                 } finally {
//                     // Delete temporary file
//                     await fs.unlink(outputPath).catch(() => { });

//                     activeUsers.delete(userId);
//                 }

//             } catch (error) {
//                 console.error("TTS Error:", error);
//                 console.error("Error Code:", error.code);
//                 console.error("Error Message:", error.message);

//                 if (
//                     error.message?.includes("429") ||
//                     error.message?.includes("Too Many Requests")
//                 ) {
//                     await ctx.reply(
//                         "سرویس تبدیل متن به صوت در حال حاضر محدودیت درخواست دارد. لطفاً چند دقیقه بعد دوباره تلاش کنید."
//                     );
//                 } else if (error.code === "ECONNRESET") {
//                     await ctx.reply(
//                         "ارتباط با سرویس تبدیل صوت قطع شد. لطفاً اتصال پروکسی خود را بررسی کنید."
//                     );
//                 } else {
//                     await ctx.reply(
//                         "خطا در تولید صوت. لطفاً دوباره تلاش کنید."
//                     );
//                 }

//             } finally {
//                 activeUsers.delete(userId);
//             }
//         }

//     } catch (err) {
//         console.error("Translation Error:", err);

//         return ctx.reply(
//             "متأسفانه خطایی در پردازش درخواست رخ داد.",
//             backButtons()
//         );
//     }
// }