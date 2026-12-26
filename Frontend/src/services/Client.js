import axios from "axios";

const Client = axios.create({
    baseURL: "https://excel-data-analytics-ns2s.onrender.com/api",
    withCredentials: true,
});

export const setAuthToken = (token) => {
    if (token) {
        Client.defaults.headers.common.Authorization = `Bearer ${token}`;
    } else {
        delete Client.defaults.headers.common.Authorization;
    }
};

export default Client;
