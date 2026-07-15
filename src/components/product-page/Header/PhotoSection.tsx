"use client";

import { Product } from "@/types/product.types";
import Image from "next/image";
import React, { useState } from "react";

const isVideo = (url: string) => url.match(/\.(mp4|webm|ogg)$/i);

const MediaRenderer = ({
  src,
  className,
  alt,
  priority = false,
}: {
  src: string;
  className: string;
  alt: string;
  priority?: boolean;
}) => {
  if (isVideo(src)) {
    return (
      <video
        src={src}
        className={`${className} w-full h-full scale-[2] translate-x-[-88px] hover:scale-[2.1] transition-all duration-500`}
        autoPlay
        loop
        muted
        playsInline
      />
    );
  }
  return (
    <Image
      src={src}
      width={444}
      height={530}
      className={className}
      alt={alt}
      priority={priority}
      unoptimized
    />
  );
};

const PhotoSection = ({ data }: { data: Product }) => {
  // 默认封面
  const [selected, setSelected] = useState<string>(data.srcUrl);

  return (
    <div className="flex flex-col-reverse lg:flex-row lg:space-x-3.5">
      {data?.gallery && data.gallery.length > 0 && (
        <div className="flex lg:flex-col space-x-3 lg:space-x-0 lg:space-y-3.5 w-full lg:w-fit items-center lg:justify-start justify-center">
          {data.gallery.map((media, index) => (
            <button
              key={index}
              type="button"
              className="bg-[#F0EEED] rounded-[13px] xl:rounded-[20px] w-full max-w-[111px] xl:max-w-[152px] max-h-[106px] xl:max-h-[167px] xl:min-h-[167px] aspect-square overflow-hidden"
              onClick={() => setSelected(media)}
            >
              <MediaRenderer
                src={media}
                className="rounded-md w-full h-full object-cover hover:scale-110 transition-all duration-500"
                alt={data.title}
              />
            </button>
          ))}
        </div>
      )}

      <div className="flex items-center justify-center bg-[#F0EEED] rounded-[13px] sm:rounded-[20px] w-full sm:w-96 md:w-full mx-auto h-full max-h-[530px] min-h-[330px] lg:min-h-[380px] xl:min-h-[530px] overflow-hidden mb-3 lg:mb-0">
        <MediaRenderer
          src={selected}
          className="rounded-md w-full h-full object-cover hover:scale-110 transition-all duration-500"
          alt={data.title}
          priority
        />
      </div>
    </div>
  );
};

export default PhotoSection;
