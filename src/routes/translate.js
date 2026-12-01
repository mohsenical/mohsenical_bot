
const { client } = require("../servers/redis");

const { SourceLanguage, TargetLanguage, backButtons } = require("../components/buttons");

const {
    selectEnginTranslate,
    selectSourseLanguage,
    selectTargetLanguage
} = require("../utils/modulesActions");

const { translateFetched } = require("../utils/translatefetched");

// Translation Engines
const googleTranslateEngin = (ctx) =>
    selectEnginTranslate(ctx, client, "زبان مبدا رو انتخاب کنید (🌐)", SourceLanguage());

const microsoftTranslateEngin = (ctx) =>
    selectEnginTranslate(ctx, client, "زبان مبدا رو انتخاب کنید (🌐)", SourceLanguage());

const yandexTranslateEngin = (ctx) =>
    selectEnginTranslate(ctx, client, "زبان مبدا رو انتخاب کنید (🌐)", SourceLanguage());

// Language Handlers
const sourseLanguageHandeler = (ctx) =>
    selectSourseLanguage(ctx, client, "زبان مقصد را انتخاب کنید (🎯)", TargetLanguage());

const targetLanguageHandeler = (ctx) =>
    selectTargetLanguage(ctx, client, "متن را وارد کنید ... (✍️)");

module.exports = {
    googleTranslateEngin,
    microsoftTranslateEngin,
    yandexTranslateEngin,
    sourseLanguageHandeler,
    targetLanguageHandeler,
    userText
};
