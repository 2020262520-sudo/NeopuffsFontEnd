import { Product } from "@/types/product.types";
import { getProductById } from "@/utils/product";
import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import React from "react";

export type SpecItem = {
  label: string;
  value: string;
};

const specsData: SpecItem[] = [
  {
    label: " Material composition",
    value: "100% Cotton",
  },
  {
    label: "Care instructions",
    value: "Machine wash warm, tumble dry",
  },
  {
    label: "Fit type",
    value: "Classic Fit",
  },
  {
    label: "Pattern",
    value: "Solid",
  },
];

const ProductDetails = ({ productData }: { productData: Product }) => {
  return (
    <>
      {productData.specs?.map((item, i) => {
        if (item.label === 'flavor') {
          return <Image
            key={i}
            unoptimized={true}
            priority
            src={item.value}
            height={100}
            width={100}
            alt={item.label}
            className="w-full h-full object-cover"
          />
        }
        return <>
          <div className="grid grid-cols-3" key={i}>
            <div>
              <p className="text-sm py-3 w-full leading-7 lg:py-4 pr-2 text-neutral-500">
                {item.label}
              </p>
            </div>
            <div className="col-span-2 py-3 lg:py-4 border-b">
              <p className="text-sm w-full leading-7 text-neutral-800 font-medium">
                {item.value}
              </p>
            </div>
          </div>
        </>
      })}
    </>
  );
};

export default ProductDetails;
