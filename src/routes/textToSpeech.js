const { selectEnginTextToSpeechBtns, backButtonsTextToSpeech, allLanguagesTextToSpeech } = require("../components/buttons");
const { selectEnginTextToSpeech, selectTextToSpeechLanguage } = require("../utils/modulesActions");
const { client } = require("../servers/redis");

exports.googleTextToSpeechEngin = (ctx) =>
    selectTextToSpeechLanguage(ctx, client, "زبان موردنظر خود را انتخاب کنید (🖥)", allLanguagesTextToSpeech());

exports.textToSpeechHandeler = (ctx) =>
    selectEnginTextToSpeech(ctx, client, "متنی که میخواهید به صدا تبدیل شود را وارد کنید (🎙)", backButtonsTextToSpeech());

exports.microsoftTextToSpeechEngin = (ctx) =>
    selectEnginTextToSpeech(ctx, client, "متنی که میخواهید به صدا تبدیل شود را وارد کنید (🎙)", backButtonsTextToSpeech());




