import axios from "axios";
import { TokenService } from "./token";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

// axios config
export const axiosClient = axios.create({
  baseURL: API_URL,
  timeout: 30000,
});

axiosClient.interceptors.request.use(
  function (config) {
    // Do something before request is sent
    // const token = TokenService.getLocalAccessToken();
    // config.headers.Authorization = "Bearer " + token;
    config.headers.Accept = "application/json";
    config.headers["Content-Type"] = "application/json";
    return config;
  },
  function (error) {
    // Do something with request error
    return Promise.reject(error);
  },
);

// Add a response interceptor
axiosClient.interceptors.response.use(
  function (response) {
    // Any status code that lie within the range of 2xx cause this function to trigger
    // Do something with response data
    return response;
  },
  function (error) {
    // Any status codes that falls outside the range of 2xx cause this function to trigger
    // Do something with response error
    return Promise.reject(error);
  },
);
