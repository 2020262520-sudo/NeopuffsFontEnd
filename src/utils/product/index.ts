// src/services/product.ts

import api from "@/utils/request";
import { Product } from "@/types/product.types";

export const getProducts = async (): Promise<Product[]> => {
    return await api.get("/product");
};

export const getNewProducts = async (): Promise<Product[]> => {
    return await api.post("/product/state", {
        state: 2,
    });
};

export const getTopSellProducts = async (): Promise<Product[]> => {
    return await api.post("/product/state", {
        state: 3,
    });
};

export const getProductById = async (id: string): Promise<Product> => {
    return await api.get(`/product/${id}`);
};

export const isVideo = (url: string) =>
    url.match(/\.(mp4|webm|ogg)$/i) ? true : false;
