const { selectEnginTextToSpeechBtns, backButtonsTextToSpeech } = require("../components/buttons");
const { selectEnginTextToSpeech } = require("../utils/modulesActions");
const { client } = require("../servers/redis");

exports.googleTextToSpeechEngin = (ctx) =>
    selectEnginTextToSpeech(ctx, client, "متنی که میخواهید به صدا تبدیل شود را وارد کنید.", backButtonsTextToSpeech());


exports.microsoftTextToSpeechEngin = (ctx) =>
    selectEnginTextToSpeech(ctx, client, "متنی که میخواهید به صدا تبدیل شود را وارد کنید.", backButtonsTextToSpeech());




