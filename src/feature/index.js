const { selectEnginTranslate, selectEnginTextToSpeechBtns } = require("../components/buttons")

const translateHandeler = (ctx) => {
    ctx.editMessageText("مترجم هوشمند شما؛ همیشه آماده، همیشه همراه :)", selectEnginTranslate())
}

const textToSpeechHandeler = (ctx) => {
    ctx.editMessageText("🎙️ تبدیل متن به ویس", selectEnginTextToSpeechBtns())
}

module.exports = { translateHandeler, textToSpeechHandeler }