const { client } = require("../servers/redis");

const { googleDestinationLanguage, microsoftDestinationLanguage, yandexDestinationLanguage } = require("../components/buttons");
const { enginTranslateModules, selectLangModules } = require("../utils/modulesActions");



//* start code...
exports.googleTranslate = (ctx) => enginTranslateModules(ctx, client, "زبان مورد نظر رو انتخاب کنید", googleDestinationLanguage())

exports.microsoftTranslate = (ctx) => enginTranslateModules(ctx, client, "زبان مورد نظر رو انتخاب کنید", microsoftDestinationLanguage())

exports.yandexTranslate = (ctx) => enginTranslateModules(ctx, client, "زبان مورد نظر رو انتخاب کنید", yandexDestinationLanguage())


exports.selectLanguage = (ctx) => selectLangModules(ctx, client, "متن را وارد کنید ...")

exports.userText = (ctx) => {
    const userText = ctx.message.text;

    ctx.reply(`متن دریافتی: ${userText}`);
}

