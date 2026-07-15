// src/utils/request.ts

import axios from "axios";
import { env } from "process";

const request = axios.create({
    baseURL: "http://156.224.19.169:7881",
    timeout: 10000,
});

// 请求拦截
request.interceptors.request.use((config) => {
    if (typeof window !== "undefined") {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }
    return config;
});

// 响应拦截
request.interceptors.response.use(
    (res) => res.data,
    (err) => {
        const config = err.config || {};

        const fullUrl = `${config.baseURL || ""}${config.url || ""}`;

        console.error("❌ 请求失败：", {
            method: config.method,
            fullUrl, // ✅ 完整路径
            baseURL: config.baseURL,
            url: config.url,
            params: config.params,
            data: config.data,
            status: err.response?.status,
            statusText: err.response?.statusText,
            message: err.message,
        });

        return Promise.reject(err);
    },
);

// 👇 你问的代码放这里
type Method = "GET" | "POST" | "PUT" | "DELETE";

const http = <T = any>(url: string, method: Method, data?: any): Promise<T> => {
    return request({
        url,
        method,
        ...(method === "GET" ? { params: data } : { data }),
    });
};

// 对外导出统一 API
export const api = {
    get: <T>(url: string, params?: any) => http<T>(url, "GET", params),
    post: <T>(url: string, data?: any) => http<T>(url, "POST", data),
    put: <T>(url: string, data?: any) => http<T>(url, "PUT", data),
    delete: <T>(url: string, data?: any) => http<T>(url, "DELETE", data),
};

export default api;
