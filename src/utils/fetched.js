
const axios = require("axios");

const errors = {
    400: "پارامترهای درخواست نامعتبر هستند.",
    402: "سرویس ترجمه در حال حاضر پاسخ‌گو نیست. لطفاً بعداً دوباره تلاش کنید. یا از متور ترجمه دیگری استفاده کنید.",
    403: "دسترسی به سرویس ترجمه محدود شده است.",
    404: "نتیجه‌ای برای ترجمه پیدا نشد.",
    500: "خطای داخلی سرور."
};

axios.interceptors.response.use(
    response => response,
    error => {
        const status = error.response?.status;

        return Promise.reject({
            status: status || 500,
            message: errors[status] || "خطای نامشخص در ارتباط با سرور."
        });
    }
);

const translateFetched = async (ctx, engin, dataToTranslate) => {
    const options = {
        method: "post",
        url: `https://api.one-api.ir/translate/v1/${engin}/`,
        headers: {
            "one-api-token": process.env.ONE_API_TOKEN,
            "Content-Type": "application/json"
        },
        data: dataToTranslate
    };

    try {
        const { data } = await axios.request(options);

        // بررسی خطای داخل پاسخ API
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
        return {
            status: error.status || 500,
            result: null,
            message: error.message || "خطای نامشخص در ارتباط با سرور."
        };
    }
};

module.exports = { translateFetched };
