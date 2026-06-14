import React from "react";
import { ICurrentItem } from "./userOpinionSlider";
import { ICONS } from "@/constants/icons";

interface SliderItemProps {
  currentItem: ICurrentItem;
  activeIndex:number
}

export const SliderItem = ({ currentItem,activeIndex }: SliderItemProps) => {
  return (
    <div className="w-full max-w-xs sm:max-w-[450px] h-56 bg-[#f17732] relative rounded-4xl rounded-tl-none p-9 transition-all duration-500"
        style={{
            transform:`translateX(${activeIndex *105}%)`,
        }}
    >
      <div className="bg-gray-50 absolute p-3 rounded-xl -top-7 border border-gray-50 shadow-sm right-10">
        <ICONS.Quote className="text-[#f17732] fill-[#f17732]" />
      </div>

      <p className="italic line-clamp-3 text-justify text-gray-50">
        {currentItem.comment}
      </p>

      <div className="space-y-1 absolute bottom-10">
        <p className="text-gray-50 text-xl font-bold">{currentItem.author}</p>
        <p className="text-gray-200 text-sm font-bold">{currentItem.role}</p>
      </div>

      <ICONS.Quote className="size-16 sm:size-28 absolute bottom-3 left-10 rotate-180 fill-white text-white opacity-40" />
    </div>
  );
};
