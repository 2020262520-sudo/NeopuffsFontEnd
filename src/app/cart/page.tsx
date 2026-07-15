"use client";

import BreadcrumbCart from "@/components/cart-page/BreadcrumbCart";
import ProductCard from "@/components/cart-page/ProductCard";
import { Button } from "@/components/ui/button";
import InputGroup from "@/components/ui/input-group";
import { cn } from "@/lib/utils";
import { integralCF } from "@/styles/fonts";
import { FaArrowRight } from "react-icons/fa6";
import { MdOutlineLocalOffer } from "react-icons/md";
import { TbBasketExclamation } from "react-icons/tb";
import React, { useRef } from "react";
import { RootState } from "@/lib/store";
import { useAppSelector } from "@/lib/hooks/redux";
import Link from "next/link";
import { isVideo } from "@/utils/product";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import Image from "next/image";
export default function CartPage() {
  const code = useRef<HTMLInputElement>(null);
  const { cart, totalPrice, adjustedTotalPrice } = useAppSelector(
    (state: RootState) => state.carts
  );
  console.log("🚀 ~ CartPage ~ cart:", cart)

  function GoCheckout() {

  }


  function ApplyHandler() {
    if (code.current) {

    }
  }
  return (
    <main className="pb-20">
      <Dialog.Root>
        {/* 打开按钮 */}


        {/* Portal：挂到 body，避免被父级影响 */}
        <Dialog.Portal>
          {/* 遮罩层 */}
          <Dialog.Overlay className="fixed inset-0 bg-black/50 z-40" />

          {/* 弹窗内容 */}
          <Dialog.Content className="fixed z-50 left-1/2 top-1/2 w-[90vw] max-w-md -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-lg shadow-lg">

            {/* 标题 */}
            <Dialog.Title className="text-xs sm:text-sm font-semibold">
              当前所处地区限制,请联系客服为您提供结算服务
            </Dialog.Title>

            {/* 描述 */}
            <Dialog.Description className="text-sm text-gray-500 mt-2 flex justify-center items-center">
              请各位客户截屏购物车页面，并发送给客服，客服会为您提供结算服务
              <Image
                unoptimized={true}
                priority
                src="https://vpa.s3.cn-north-1.jdcloud-oss.com/banner/me.png"
                height={300}
                width={300}
                alt="cart"
                className="max-w-[300px] max-h-[300px]"
              />

            </Dialog.Description>

            {/* 关闭按钮 */}
            <Dialog.Close asChild>
              <button className="absolute top-3 right-3">
                <X size={18} />
              </button>
            </Dialog.Close>

          </Dialog.Content>
        </Dialog.Portal>

        <div className="max-w-frame mx-auto px-4 xl:px-0">
          {cart && cart.items.length > 0 ? (
            <>
              <BreadcrumbCart />
              <h2
                className={cn([
                  integralCF.className,
                  "font-bold text-[32px] md:text-[40px] text-black uppercase mb-5 md:mb-6",
                ])}
              >
                your cart
              </h2>
              <div className="flex flex-col lg:flex-row space-y-5 lg:space-y-0 lg:space-x-5 items-start">
                <div className="w-full p-3.5 md:px-6 flex-col space-y-4 md:space-y-6 rounded-[20px] border border-black/10">
                  {cart?.items.map((product, idx, arr) => {
                    return <>
                      <React.Fragment key={idx}>
                        <ProductCard data={product} />
                        {arr.length - 1 !== idx && (
                          <hr className="border-t-black/10" />
                        )}
                      </React.Fragment>
                    </>
                  })}
                </div>
                <div className="w-full lg:max-w-[505px] p-5 md:px-6 flex-col space-y-4 md:space-y-6 rounded-[20px] border border-black/10">
                  <h6 className="text-xl md:text-2xl font-bold text-black">
                    订单详情
                  </h6>
                  <div className="flex flex-col space-y-5">
                    <div className="flex items-center justify-between">
                      <span className="md:text-xl text-black/60">小计</span>
                      <span className="md:text-xl font-bold">${totalPrice}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="md:text-xl text-black/60">
                        折扣 (-
                        {Math.round(
                          ((totalPrice - adjustedTotalPrice) / totalPrice) * 100
                        )}
                        %)
                      </span>
                      <span className="md:text-xl font-bold text-red-600">
                        -${Math.round(totalPrice - adjustedTotalPrice)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="md:text-xl text-black/60">
                        运费
                      </span>
                      <span className="md:text-xl font-bold">免费</span>
                    </div>
                    <hr className="border-t-black/10" />
                    <div className="flex items-center justify-between">
                      <span className="md:text-xl text-black">总计</span>
                      <span className="text-xl md:text-2xl font-bold">
                        ${Math.round(adjustedTotalPrice)}
                      </span>
                    </div>
                  </div>
                  <div className="flex space-x-3">
                    <InputGroup className="bg-[#F0F0F0]">
                      <InputGroup.Text>
                        <MdOutlineLocalOffer className="text-black/40 text-2xl" />
                      </InputGroup.Text>
                      <InputGroup.Input
                        type="text"
                        name="code"
                        placeholder="添加客服微信 neopuff2 领8折优惠"
                        className="bg-transparent placeholder:text-black/40"
                        ref={code}
                      />
                    </InputGroup>
                    <Button
                      type="button"
                      className="bg-black rounded-full w-full max-w-[119px] h-[48px]"
                      onClick={ApplyHandler}
                    >
                      应用
                    </Button>
                  </div>
                  <Dialog.Trigger asChild>
                    <Button
                      type="button"
                      className="text-sm md:text-base font-medium bg-black rounded-full w-full py-4 h-[54px] md:h-[60px] group"
                      onClick={GoCheckout}
                    >
                      去结算{" "}
                      <FaArrowRight className="text-xl ml-2 group-hover:translate-x-1 transition-all" />
                    </Button>
                  </Dialog.Trigger>
                </div>
              </div>
            </>
          ) : (
            <div className="flex items-center flex-col text-gray-300 mt-32">
              <TbBasketExclamation strokeWidth={1} className="text-6xl" />
              <span className="block mb-4">Your shopping cart is empty.</span>
              <Button className="rounded-full w-24" asChild>
                <Link href="/shop">Shop</Link>
              </Button>
            </div>
          )}
        </div>
      </Dialog.Root>
    </main >
  );
}
