"use client";

import * as Select from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import {
  Color,
  setColorSelection,
} from "@/lib/features/products/productsSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks/redux";
import { RootState } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Product } from "@/types/product.types";
import React from "react";
import { IoMdCheckmark } from "react-icons/io";

const colorsData: Color[] = [
  {
    name: "Brown",
    code: "bg-[#4F4631]",
    flavor: "https://vpa.s3.cn-north-1.jdcloud-oss.com/yooz/yooz_banner.png",
  },
  {
    name: "Green",
    code: "bg-[#314F4A]",
    flavor: "https://vpa.s3.cn-north-1.jdcloud-oss.com/yooz/yooz_banner.png",
  },
  {
    name: "Blue",
    code: "bg-[#31344F]",
    flavor: "https://vpa.s3.cn-north-1.jdcloud-oss.com/yooz/yooz_banner.png",
  },
];

type FlavorItem = {
  name: string;
  value: string;
};

const ColorSelection = ({ data }: { data: Product }) => {
  const { colorSelection } = useAppSelector(
    (state: RootState) => state.products
  );

  const dispatch = useAppDispatch();
  const flavorData: Color[] = data.flavor ?? []
  const visibleList = flavorData.slice(0, 5);
  const hiddenList = flavorData.slice(5);
  return (
    <div className="flex flex-col">
      <span className="text-sm sm:text-base text-black/60 mb-4">
        当前选择口味：{colorSelection.name}
      </span>
      <div className="flex items-center flex-wrap space-x-3 sm:space-x-4">
        {visibleList.map((color, index) => {
          const img = color?.value;

          return (
            <button
              key={index}
              type="button"
              className="rounded-full w-9 sm:w-10 h-9 sm:h-10 flex items-center justify-center bg-gray-200"
              style={{
                backgroundImage: img ? `url(${img})` : "none",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
              onClick={() => dispatch(setColorSelection(color))}
            >
              {colorSelection.name === color.name && (
                <IoMdCheckmark className="text-black" />
              )}
            </button>
          );
        })}
        {/* 剩下的换成下拉选择 */}
        {/* 下拉选择（剩余的） */}
        {hiddenList.length > 0 && (
          <Select.Root
            value={String(colorSelection?.value ?? "")}
            onValueChange={(val) => {
              const selected = hiddenList.find(
                (item) => String(item.value) === val
              );
              if (selected) {
                dispatch(setColorSelection(selected));
              }
            }}
          >
            {/* 触发器 */}
            <Select.Trigger className="flex items-center justify-between border rounded px-3 h-9 min-w-[120px]">
              <Select.Value placeholder="更多口味" />
              <Select.Icon>
                <ChevronDown size={16} />
              </Select.Icon>
            </Select.Trigger>

            {/* 下拉内容 */}
            <Select.Portal>
              <Select.Content className="bg-white border rounded shadow-md z-50">
                <Select.Viewport className="p-1">
                  {hiddenList.map((item, idx) => (
                    <Select.Item
                      key={idx}
                      value={String(item.value)}
                      className="flex items-center justify-between px-2 py-1.5 text-sm cursor-pointer hover:bg-gray-100 rounded"
                    >
                      <Select.ItemText>{item.name}</Select.ItemText>

                      <Select.ItemIndicator>
                        <Check size={14} />
                      </Select.ItemIndicator>
                    </Select.Item>
                  ))}
                </Select.Viewport>
              </Select.Content>
            </Select.Portal>
          </Select.Root>
        )}
      </div>
    </div>
  );
};

export default ColorSelection;
