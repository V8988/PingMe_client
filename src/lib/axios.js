import axios from "axios";

const BASE_URL = 'https://pingme-server-tye0.onrender.com/api';

export const axiosInstance = axios.create({
    baseURL:BASE_URL,
    withCredentials:true
});