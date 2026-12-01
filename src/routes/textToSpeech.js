const { selectEnginTextToSpeechBtns } = require("../components/buttons");
const { selectEnginTextToSpeech } = require("../utils/modulesActions");

exports.googleTextToSpeechEngin = (ctx) =>
    selectEnginTextToSpeech(ctx, client, "🎙️ موتور تبدیل متن به ویس را انتخاب کنید (🎯)", selectEnginTextToSpeechBtns());

exports.microsoftTextToSpeechEngin = (ctx) =>
    selectEnginTextToSpeech(ctx, client, "🎙️ موتور تبدیل متن به ویس را انتخاب کنید (🎯)", selectEnginTextToSpeechBtns());
