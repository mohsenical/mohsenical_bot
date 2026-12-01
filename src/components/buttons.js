const { Markup } = require("telegraf")

const showMenuStartBot = () => {
    return Markup.inlineKeyboard([
        [
            Markup.button.callback('Translator (ترجمه)', 'translate'),
        ],
        [
            Markup.button.callback('تبدیل متن به ویس (🎙️)', 'text_to_speech'),
        ],
        [
            Markup.button.callback('درباره من (👤)', 'about_me'),
            Markup.button.callback('راهنمای ربات (❓)', 'help_me')
        ],

    ])
}

const selectEnginTranslate = () => {
    return Markup.inlineKeyboard([
        [
            Markup.button.callback("ترجمه با Google (🌐)", "google"),
            Markup.button.callback("ترجمه با Microsoft (🌐)", "microsoft")
        ],
        [
            Markup.button.callback("ترجمه با Yandex (🌐)", "yandex")
        ],
    ])
}

const SourceLanguage = () => {
    return Markup.inlineKeyboard([
        [
            Markup.button.callback("فارسی (🇮🇷)", "fa_Source"),
            Markup.button.callback("انگلیسی (🇺🇸)", "en_Source"),
            Markup.button.callback("عربی (🇸🇦)", "ar_Source"),
        ],
        [
            Markup.button.callback("پرتغالی (🇵🇹)", "pt_Source"),
            Markup.button.callback("فرانسوی (🇫🇷)", "fr_Source"),
            Markup.button.callback("آلمانی (🇩🇪)", "de_Source"),
        ],
        [
            Markup.button.callback("اسپانیایی (🇪🇸)", "es_Source"),
            Markup.button.callback("روسی (🇷🇺)", "ru_Source"),
            Markup.button.callback("ایتالیایی (🇮🇹)", "it_Source"),
        ],
        [
            Markup.button.callback("چینی (🇨🇳)", "zh_Source"),
            Markup.button.callback("ژاپنی (🇯🇵)", "ja_Source"),
            Markup.button.callback("کره‌ای (🇰🇷)", "ko_Source"),
        ],
        [
            Markup.button.callback("هندی (🇮🇳)", "hi_Source"),
            Markup.button.callback("ترکی (🇹🇷)", "tr_Source"),
            Markup.button.callback("هلندی (🇳🇱)", "nl_Source"),
        ]
    ])
}

const TargetLanguage = () => {
    return Markup.inlineKeyboard([
        [
            Markup.button.callback("فارسی (🇮🇷)", "fa_Target"),
            Markup.button.callback("انگلیسی (🇺🇸)", "en_Target"),
            Markup.button.callback("عربی (🇸🇦)", "ar_Target"),
        ],
        [
            Markup.button.callback("پرتغالی (🇵🇹)", "pt_Target"),
            Markup.button.callback("فرانسوی (🇫🇷)", "fr_Target"),
            Markup.button.callback("آلمانی (🇩🇪)", "de_Target"),
        ],
        [
            Markup.button.callback("اسپانیایی (🇪🇸)", "es_Target"),
            Markup.button.callback("روسی (🇷🇺)", "ru_Target"),
            Markup.button.callback("ایتالیایی (🇮🇹)", "it_Target"),
        ],
        [
            Markup.button.callback("چینی (🇨🇳)", "zh_Target"),
            Markup.button.callback("ژاپنی (🇯🇵)", "ja_Target"),
            Markup.button.callback("کره‌ای (🇰🇷)", "ko_Target"),
        ],
        [
            Markup.button.callback("هندی (🇮🇳)", "hi_Target"),
            Markup.button.callback("ترکی (🇹🇷)", "tr_Target"),
            Markup.button.callback("هلندی (🇳🇱)", "nl_Target"),
        ]
    ])
}

const backButtons = () => {
    return Markup.inlineKeyboard([
        [
            Markup.button.callback("ادامه (➡️)", "translate"),
            Markup.button.callback("بیشتر بخوانید (❓)", "help_me"),
        ],
        [
            Markup.button.callback('Translator (ترجمه)', 'translate'),
        ]
    ])
}

const selectEnginTextToSpeechBtns = () => {
    return Markup.inlineKeyboard([
        [
            Markup.button.callback("Google (🎙️)", "google_text_to_speech"),
            Markup.button.callback("Microsoft (🎙️)", "microsoft_text_to_speech"),
        ]
    ])
}

const backButtonsTextToSpeech = () => {
    return Markup.inlineKeyboard([
        [
            Markup.button.callback("بازگشت (⬅️)", "text_to_speech"),
            Markup.button.callback("بیشتر بخوانید (❓)", "help_me"),
        ]
    ])
}

const allLanguagesTextToSpeech = () => {
    return Markup.inlineKeyboard([
        [
            Markup.button.callback("فارسی (🇮🇷)", "fa_TextToSpeech"),
            Markup.button.callback("انگلیسی (🇺🇸)", "en_TextToSpeech"),
            Markup.button.callback("عربی (🇸🇦)", "ar_TextToSpeech"),
        ],
        [
            Markup.button.callback("پرتغالی (🇵🇹)", "pt_TextToSpeech"),
            Markup.button.callback("فرانسوی (🇫🇷)", "fr_TextToSpeech"),
            Markup.button.callback("آلمانی (🇩🇪)", "de_TextToSpeech"),
        ],
        [
            Markup.button.callback("اسپانیایی (🇪🇸)", "es_TextToSpeech"),
            Markup.button.callback("روسی (🇷🇺)", "ru_TextToSpeech"),
            Markup.button.callback("ایتالیایی (🇮🇹)", "it_TextToSpeech"),
        ],
        [
            Markup.button.callback("چینی (🇨🇳)", "zh_TextToSpeech"),
            Markup.button.callback("ژاپنی (🇯🇵)", "ja_TextToSpeech"),
            Markup.button.callback("کره‌ای (🇰🇷)", "ko_TextToSpeech"),
        ],
        [
            Markup.button.callback("هندی (🇮🇳)", "hi_TextToSpeech"),
            Markup.button.callback("ترکی (🇹🇷)", "tr_TextToSpeech"),
            Markup.button.callback("هلندی (🇳🇱)", "nl_TextToSpeech"),
        ]
    ])
}

module.exports = {
    showMenuStartBot,
    selectEnginTranslate,
    selectEnginTextToSpeechBtns,
    SourceLanguage,
    TargetLanguage,
    backButtons,
    backButtonsTextToSpeech,
    allLanguagesTextToSpeech
}