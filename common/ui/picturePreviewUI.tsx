"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { ButtonUI } from "./buttonUI";

import { ICONS } from "@/constants/icons";

interface PicturePreviewUIProps {
  selectedIndex: number;
  pictures: {
    picture: string;
    caption: string;
  }[];
  onClose: () => void;
}

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL_DRMEET?.replace(/\/api\/?$/, "") ?? "";

export const PicturePreviewUI = ({
  selectedIndex,
  pictures,
  onClose,
}: PicturePreviewUIProps) => {
  const currentIndex = useRef(selectedIndex);
  const [currentPicture, setCurrentPicture] = useState(pictures[selectedIndex]);

  const handleClose = () => {
    currentIndex.current = 0;
    setCurrentPicture(pictures[selectedIndex]);
    onClose();
  };

  const handleNext = () => {
    const index = currentIndex.current;

    if (index === pictures.length - 1) {
      currentIndex.current = 0;
      return setCurrentPicture(pictures[0]);
    }

    setCurrentPicture(pictures[index + 1]);
    currentIndex.current = index + 1;
  };

  const handlePrevious = () => {
    const index = currentIndex.current;

    if (index === 0) return;

    setCurrentPicture(pictures[index - 1]);
    currentIndex.current = index - 1;
  };

  return (
    <div className="w-full h-full fixed inset-0 z-20 bg-black/80 p-2">
      <ButtonUI
        color="error"
        className="!min-w-fit !rounded-full !p-1.5 !absolute left-2"
        onClick={handleClose}
      >
        <ICONS.Close className="size-5" />
      </ButtonUI>

      <div className="h-[87%] flex flex-1 justify-between items-center gap-3 md:gap-0 py-4">
        <ButtonUI
          className="!min-w-fit !rounded-full !p-1.5"
          color="inherit"
          onClick={handlePrevious}
        >
          <ICONS.ChevronRight className="size-7" />
        </ButtonUI>
        <div className="relative w-10/12 h-3/12 sm:h-5/12 md:h-7/12 lg:h-11/12">
          <Image
            fill
            src={BASE_URL + currentPicture.picture}
            alt="currentPic"
            className="object-contain"
            unoptimized
          />
        </div>
        <ButtonUI
          className="!min-w-fit !rounded-full !p-1.5"
          color="inherit"
          onClick={handleNext}
        >
          <ICONS.ChevronLeft className="size-7" />
        </ButtonUI>
      </div>
      <p className="text-gray-50 text-lg text-center">
        {currentPicture.caption}
      </p>

      <div className="flex justify-center items-center gap-2 w-full overflow-x-auto">
        {pictures.map((p, index) => (
          <button
            key={index}
            className="relative size-24 rounded-sm opacity-80 hover:opacity-100 transition-opacity duration-300 hover:shadow-sm hover:shadow-white cursor-pointer overflow-hidden"
            onClick={() => setCurrentPicture(p)}
          >
            <Image
              fill
              src={BASE_URL + p.picture}
              alt="currentPic"
              unoptimized
            />
          </button>
        ))}
      </div>
    </div>
  );
};
