import ProductListSec from "@/components/common/ProductListSec";
import Brands from "@/components/homepage/Brands";
import DressStyle from "@/components/homepage/DressStyle";
import Header from "@/components/homepage/Header";
import Reviews from "@/components/homepage/Reviews";
import { Product } from "@/types/product.types";
import { Review } from "@/types/review.types";
import { getNewProducts, getProducts, getTopSellProducts } from "@/utils/product";

// Arrivals新产品
export const newArrivalsData: Product[] = [
    {
        id: 1,
        title: "YooZ 积木 4",
        description:
            "YOOZ 积木款采用思摩尔 (港股上市：06969.HK) 正品陶瓷芯，口感稳定防漏油，品牌正品保障，外观潮流便携。",
        srcUrl: "https://vpa.s3.cn-north-1.jdcloud-oss.com/5a61915e3654b8407ed9fcb8022752c1.jpg?AWSAccessKeyId=JDC_2F5DDF2F99963F22D4782C7F62CB&Expires=1778953986&Signature=iqKndfNqUPrw5vbUmi1X%2FFVLWuA%3D",
        gallery: ["/images/pic1.png", "/images/pic10.png", "/images/pic11.png"],
        price: 95,
        discount: {
            amount: 0,
            percentage: 0,
        },
        rating: 4.5,
    },
    {
        id: 2,
        title: "Skinny Fit Jeans",
        srcUrl: "https://vpa.s3.cn-north-1.jdcloud-oss.com/5a61915e3654b8407ed9fcb8022752c1.jpg?AWSAccessKeyId=JDC_2F5DDF2F99963F22D4782C7F62CB&Expires=1778953986&Signature=iqKndfNqUPrw5vbUmi1X%2FFVLWuA%3D",
        gallery: ["/images/pic2.png"],
        price: 260,
        discount: {
            amount: 0,
            percentage: 20,
        },
        rating: 3.5,
    },
    {
        id: 3,
        title: "Chechered Shirt",
        srcUrl: "https://vpa.s3.cn-north-1.jdcloud-oss.com/5a61915e3654b8407ed9fcb8022752c1.jpg?AWSAccessKeyId=JDC_2F5DDF2F99963F22D4782C7F62CB&Expires=1778953986&Signature=iqKndfNqUPrw5vbUmi1X%2FFVLWuA%3D",
        gallery: ["/images/pic3.png"],
        price: 180,
        discount: {
            amount: 0,
            percentage: 0,
        },
        rating: 4.5,
    },
    {
        id: 4,
        title: "Sleeve Striped T-shirt",
        srcUrl: "https://vpa.s3.cn-north-1.jdcloud-oss.com/5a61915e3654b8407ed9fcb8022752c1.jpg?AWSAccessKeyId=JDC_2F5DDF2F99963F22D4782C7F62CB&Expires=1778953986&Signature=iqKndfNqUPrw5vbUmi1X%2FFVLWuA%3D",
        gallery: ["/images/pic4.png", "/images/pic10.png", "/images/pic11.png"],
        price: 160,
        discount: {
            amount: 0,
            percentage: 30,
        },
        rating: 4.5,
    },
];
// Top Selling畅销产品
export const topSellingData: Product[] = [
    {
        id: 5,
        title: "Vertical Striped Shirt",
        srcUrl: "/images/pic5.png",
        gallery: ["/images/pic5.png", "/images/pic10.png", "/images/pic11.png"],
        price: 232,
        discount: {
            amount: 0,
            percentage: 20,
        },
        rating: 5.0,
    },
    {
        id: 6,
        title: "Courage Graphic T-shirt",
        srcUrl: "/images/pic6.png",
        gallery: ["/images/pic6.png", "/images/pic10.png", "/images/pic11.png"],
        price: 145,
        discount: {
            amount: 0,
            percentage: 0,
        },
        rating: 4.0,
    },
    {
        id: 7,
        title: "Loose Fit Bermuda Shorts",
        srcUrl: "/images/pic7.png",
        gallery: ["/images/pic7.png"],
        price: 80,
        discount: {
            amount: 0,
            percentage: 0,
        },
        rating: 3.0,
    },
    {
        id: 8,
        title: "Faded Skinny Jeans",
        srcUrl: "/images/pic8.png",
        gallery: ["/images/pic8.png"],
        price: 210,
        discount: {
            amount: 0,
            percentage: 0,
        },
        rating: 4.5,
    },
];

// Related Products相关产品
export const relatedProductData: Product[] = [
    {
        id: 12,
        title: "Polo with Contrast Trims",
        srcUrl: "/images/pic12.png",
        gallery: ["/images/pic12.png", "/images/pic10.png", "/images/pic11.png"],
        price: 242,
        discount: {
            amount: 0,
            percentage: 20,
        },
        rating: 4.0,
    },
    {
        id: 13,
        title: "Gradient Graphic T-shirt",
        srcUrl: "/images/pic13.png",
        gallery: [
            "/images/pic12.png",
            "/images/pic10.png",
            "/images/pic11.png",
        ],
        price: 145,
        discount: {
            amount: 0,
            percentage: 0,
        },
        rating: 3.5,
    },
    {
        id: 14,
        title: "Polo with Tipping Details",
        srcUrl: "/images/pic14.png",
        gallery: ["/images/pic14.png"],
        price: 180,
        discount: {
            amount: 0,
            percentage: 0,
        },
        rating: 4.5,
    },
    {
        id: 15,
        title: "Black Striped T-shirt",
        srcUrl: "/images/pic15.png",
        gallery: ["/images/pic15.png"],
        price: 150,
        discount: {
            amount: 0,
            percentage: 30,
        },
        rating: 5.0,
    },
];
// Reviews评论
// Reviews 评论（电子烟合规中肯版·2025.11至今）
export const reviewsData: Review[] = [
    {
        id: 1,
        user: "Jason W.",
        content: `"冰熊2w整体很稳，双功率切换实用，雾化细腻不呛喉，续航够顶，长期抽也不腻，做工和防漏都在线，属于闭眼入不踩坑的款。"`,
        rating: 5,
        date: "November 12, 2025",
    },
    {
        id: 2,
        user: "Mia T.",
        content: `"柚子口感很柔和，击喉感适中，日常用很舒服，不漏油、不糊芯，颜值简约耐看，出门携带方便，长期使用体验很稳定。"`,
        rating: 5,
        date: "November 28, 2025",
    },
    {
        id: 3,
        user: "Leo L.",
        content: `"崧A38续航和容量很良心，口感干净，冰感自然不冲，从开头到尾段味道都很一致，出差带一支足够用，性价比很高。"`,
        rating: 5,
        date: "December 10, 2025",
    },
    {
        id: 4,
        user: "Chloe S.",
        content: `"悦刻老用户了，品控一直很稳，口感纯正、解析到位，不漏油、不炸油，握持手感好，日常替烟很合适，品质放心。"`,
        rating: 5,
        date: "January 05, 2026",
    },
    {
        id: 5,
        user: "Ethan K.",
        content: `"高维口感偏醇厚，烟雾饱满，还原度不错，用料扎实，久抽不口干，功率输出稳定，适合喜欢扎实口感的用户。"`,
        rating: 5,
        date: "January 22, 2026",
    },
    {
        id: 6,
        user: "Sophia R.",
        content: `"冰熊2w液晶屏很直观，能看电量和余量，双模式切换明显，冰感清爽不腻，防漏做得好，放包里很安心，体验很完整。"`,
        rating: 5,
        date: "February 14, 2026",
    },
    {
        id: 7,
        user: "Noah Z.",
        content: `"柚子吸阻接近真烟，新手很容易适应，味道干净，不呛不辣，续航够用，日常通勤用很省心，值得推荐。"`,
        rating: 5,
        date: "March 03, 2026",
    },
    {
        id: 8,
        user: "Ava M.",
        content: `"崧A38大油仓很实用，不用频繁更换，口感稳定，冰度刚好，不刺激喉咙，做工精细，长期用性价比拉满。"`,
        rating: 5,
        date: "March 19, 2026",
    },
    {
        id: 9,
        user: "Lucas P.",
        content: `"悦刻口感调校很成熟，烟雾细腻，击喉感舒适，品控稳定，几乎不出问题，不管自用还是送人都很合适。"`,
        rating: 5,
        date: "April 02, 2026",
    },
    {
        id: 10,
        user: "Zoe H.",
        content: `"高维整体偏稳重，口感醇厚不寡淡，续航扎实，做工有质感，适合长期使用，口味稳定、不挑人，体验很均衡。"`,
        rating: 5,
        date: "April 25, 2026",
    },
];
export default async function Home() {
    const newArriaval = await getNewProducts();
    const topSelling = await getTopSellProducts();
    return (
        <>
            <Header />
            <Brands />
            <main className="my-[50px] sm:my-[72px]">
                <ProductListSec
                    title="新品上市"
                    data={newArriaval}
                    viewAllLink="/shop#new-arrivals"
                />
                <div className="max-w-frame mx-auto px-4 xl:px-0">
                    <hr className="h-[1px] border-t-black/10 my-10 sm:my-16" />
                </div>
                <div className="mb-[50px] sm:mb-20">
                    <ProductListSec
                        title="畅销产品"
                        data={topSelling}
                        viewAllLink="/shop#top-selling"
                    />
                </div>
                <div className="mb-[50px] sm:mb-20">
                    <DressStyle />
                </div>
                <Reviews data={reviewsData} />
            </main>
        </>
    );
}

