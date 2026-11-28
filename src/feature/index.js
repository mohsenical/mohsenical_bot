const { selectEnginTranslate } = require("../components/buttons")

const translateHandeler = (ctx) => {
    ctx.editMessageText("مترجم هوشمند شما؛ همیشه آماده، همیشه همراه :)", selectEnginTranslate())
}

module.exports = { translateHandeler }