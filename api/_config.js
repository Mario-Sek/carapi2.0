const axios = require("axios");

async function apiRequest(config) {
    const api = axios.create({
        baseURL: "https://carapi.app/api",
    });
    return api(config);
}

module.exports = apiRequest;
