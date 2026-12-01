
const axios = require("axios");

const errorsTranslate = {
    400: "پارامترهای درخواست نامعتبر هستند.",
    402: "سرویس ترجمه در حال حاضر پاسخ‌گو نیست. لطفاً بعداً دوباره تلاش کنید یا از موتور ترجمه دیگری استفاده کنید.",
    403: "دسترسی به سرویس ترجمه محدود شده است.",
    404: "نتیجه‌ای برای ترجمه پیدا نشد.",
    500: "خطای داخلی سرور."
};


const translateFetched = async (engin, dataToTranslate) => {
    try {
        const { data } = await axios.post(
            `https://api.one-api.ir/translate/v1/${engin}/`,
            dataToTranslate,
            {
                headers: {
                    "one-api-token": process.env.ONE_API_TOKEN,
                    "Content-Type": "application/json"
                },
                timeout: 15000
            }
        );

        if (data.status && data.status >= 400) {
            return {
                status: data.status,
                result: null,
                message: errorsTranslate[data.status] || "خطای نامشخص در سرویس ترجمه."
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
            message: errorsTranslate[status] ||
                (error.code === "ECONNABORTED"
                    ? "زمان درخواست به پایان رسید. لطفاً دوباره تلاش کنید."
                    : "خطا در برقراری ارتباط با سرویس ترجمه.")
        };
    }
};

module.exports = { translateFetched };
