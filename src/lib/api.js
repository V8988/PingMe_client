import {axiosInstance} from "./axios.js";

const getAuthUser = async () => {
    const response = await axiosInstance.get("/auth/me");
    return response.data;
}

const login = async (data) => {
   const response =  await axiosInstance.post('/auth/login',data);
   return response.data;
}

const register = async (data) => {
    const response = await axiosInstance.post('/auth/register',data);
    return response.data;
}

const onboarding = async (data) => {
    const response = await axiosInstance.post('/auth/onboarding',data);
    return response.data;
}

export {
    getAuthUser,
    login,
    register,
    onboarding
}