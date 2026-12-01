const { selectEnginTextToSpeechBtns, backButtonsTextToSpeech, allLanguagesTextToSpeech } = require("../components/buttons");
const { selectEnginTextToSpeech } = require("../utils/modulesActions");
const { client } = require("../servers/redis");

exports.googleTextToSpeechEngin = (ctx) => selectTextToSpeechLanguage(ctx, client, "متنی که میخواهید به صدا تبدیل شود را وارد کنید.", allLanguagesTextToSpeech());





exports.microsoftTextToSpeechEngin = (ctx) =>
    selectEnginTextToSpeech(ctx, client, "متنی که میخواهید به صدا تبدیل شود را وارد کنید.", backButtonsTextToSpeech());




