import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";

const TopBanner = () => {
  return (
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
      <div className="bg-black text-white text-center py-2 px-2 sm:px-4 xl:px-0">
        <div className="relative max-w-frame mx-auto">
          <p className="text-xs sm:text-sm">
            当前国家限制 无法使用完整服务 请直接购买.{" "}
            <Dialog.Trigger asChild>
              <Link href="#" className="underline font-medium">
                联系客服
              </Link>
            </Dialog.Trigger>

          </p>
          <Button
            variant="ghost"
            className="hover:bg-transparent absolute right-0 top-1/2 -translate-y-1/2 w-fit h-fit p-1 hidden sm:flex"
            size="icon"
            type="button"
            aria-label="close banner"
          >
            <Image
              unoptimized={true}
              priority
              src="/icons/times.svg"
              height={13}
              width={13}
              alt="close banner"
            />
          </Button>
        </div>
      </div>
    </Dialog.Root>
  );
};

export default TopBanner;
