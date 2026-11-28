const axios = require("axios")

const translateFetched = async (engin, userData) => {
    const option = {
        method: "post",
        url: `https://api.one-api.ir/translate/v1/${engin}/`,
        headers: {
            'one-api-token': '601526:6b056c72c2d2d',
            'Content-Type': 'application/json'
        },
        data: userData
    }


    try {
        const result = await axios.request(options);

        return result
    } catch (err) {
        console.error(err);
    }
}

module.exports = { translateFetched }