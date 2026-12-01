const axios = require("axios");

const errors = {
    400: "پارامترهای درخواست نامعتبر هستند.",
    402: "سرویس تبدیل متن به گفتار در حال حاضر پاسخ‌گو نیست. لطفاً بعداً دوباره تلاش کنید یا از موتور تبدیل دیگری استفاده کنید.",
    403: "دسترسی به سرویس تبدیل متن به گفتار محدود شده است.",
    404: "نتیجه‌ای برای تبدیل متن به گفتار پیدا نشد.",
    500: "خطای داخلی سرور."
};


const textToSpeechFetched = async (engin, dataToConvert) => {
    const options = {
        method: 'post',
        url: `https://api.one-api.ir/tts/v1/${engin}/`,
        headers: {
            'one-api-token': process.env.ONE_API_TOKEN,
            'Content-Type': 'application/json'
        },
        timeout: 15000,
        data: dataToConvert
    };

    try {
        const { data } = await axios.request(options);

        if (data.status && data.status >= 400) {
            return {
                status: data.status,
                result: null,
                message: errors[data.status] || "خطای نامشخص در سرویس ترجمه."
            };
        }

        return {
            status: 200,
            result: data.result,
            message: null
        };
    } catch (error) {
        const status = error.response?.status || error.status || 500;

        return {
            status,
            result: null,
            message: errors[status] ||
                (error.code === "ECONNABORTED"
                    ? "زمان درخواست به پایان رسید. لطفاً دوباره تلاش کنید."
                    : "خطا در برقراری ارتباط با سرویس ترجمه.")
        };
    }
}

module.exports = { textToSpeechFetched };
