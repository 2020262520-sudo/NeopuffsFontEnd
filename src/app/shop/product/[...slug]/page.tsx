import {
    newArrivalsData,
    relatedProductData,
    topSellingData,
} from "@/app/page";
import ProductListSec from "@/components/common/ProductListSec";
import BreadcrumbProduct from "@/components/product-page/BreadcrumbProduct";
import Header from "@/components/product-page/Header";
import Tabs from "@/components/product-page/Tabs";
import { Product } from "@/types/product.types";
import { getNewProducts, getProductById } from "@/utils/product";
import { notFound } from "next/navigation";

const data: Product[] = [
    ...newArrivalsData,
    ...topSellingData,
    ...relatedProductData,
];

export default async function ProductPage({
    params,
}: {
    params: { slug: string[] };
}) {

    const productData = await getProductById(params.slug[0]);
    const newProducts = await getNewProducts()
    if (!productData?.title) {
        notFound();
    }
    console.log("🚀 ~ ProductPage ~ getNewProducts:", newProducts)
    return (
        <main>
            <div className="max-w-frame mx-auto px-4 xl:px-0">
                <hr className="h-[1px] border-t-black/10 mb-5 sm:mb-6" />
                <BreadcrumbProduct title={productData?.title ?? "product"} />
                <section className="mb-11">
                    <Header data={productData} />
                </section>
                <Tabs productData={productData} />
            </div>
            <div className="mb-[50px] sm:mb-20">
                <ProductListSec
                    title="可 能 喜 欢"
                    data={newProducts}
                />
            </div>
        </main>
    );
}
