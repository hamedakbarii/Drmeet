"use client";

import Image from "next/image";
import { useRef, useState, useEffect } from "react";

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
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

export const PicturePreviewUI = ({
  selectedIndex,
  pictures,
  onClose,
}: PicturePreviewUIProps) => {
  const currentIndex = useRef(selectedIndex);
  const [currentPicture, setCurrentPicture] = useState(pictures[selectedIndex]);
  const modalRef = useRef<HTMLDivElement>(null);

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

  // Close on Escape key
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      handleClose();
    }
  };

  // Close when clicking outside the modal content
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // If the click target is the backdrop itself (not a child element)
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <div
      ref={modalRef}
      className="w-full h-full fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
      role="dialog"
      aria-modal="true"
    >
      {/* Modal Content */}
      <div
        className="w-full max-w-6xl max-h-[90vh] bg-transparent"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <ButtonUI
          color="error"
          className="!min-w-fit !rounded-full !p-1.5 !absolute right-2 top-2 z-10 shadow-lg"
          onClick={handleClose}
        >
          <ICONS.Close className="size-5" />
        </ButtonUI>

        {/* Main Image and Navigation */}
        <div className="h-[70vh] flex flex-1 justify-between items-center gap-3 md:gap-0">
          <ButtonUI
            className="!min-w-fit !rounded-full !p-2 !bg-white/20 hover:!bg-white/30 !backdrop-blur-sm transition-all duration-300 hover:scale-110"
            color="inherit"
            onClick={(e) => {
              e.stopPropagation();
              handlePrevious();
            }}
            disabled={currentIndex.current === 0}
          >
            <ICONS.ChevronRight className="size-7" />
          </ButtonUI>

          <div className="relative w-10/12 h-full">
            <Image
              fill
              src={BASE_URL + currentPicture.picture}
              alt={currentPicture.caption || "تصویر"}
              className="object-contain"
              unoptimized
              priority
            />
          </div>

          <ButtonUI
            className="!min-w-fit !rounded-full !p-2 !bg-white/20 hover:!bg-white/30 !backdrop-blur-sm transition-all duration-300 hover:scale-110"
            color="inherit"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            disabled={currentIndex.current === pictures.length - 1}
          >
            <ICONS.ChevronLeft className="size-7" />
          </ButtonUI>
        </div>

        {/* Caption */}
        <p className="text-white/90 text-lg text-center mt-4 font-medium">
          {currentPicture.caption}
        </p>

        {/* Image Counter */}
        <div className="text-center mt-1">
          <span className="text-white/50 text-sm">
            {currentIndex.current + 1} از {pictures.length}
          </span>
        </div>

        {/* Thumbnails */}
        <div className="flex justify-center items-center gap-2 w-full overflow-x-auto py-3 px-4 mt-2">
          {pictures.map((p, index) => (
            <button
              key={index}
              className={`
                relative size-16 md:size-20 rounded-lg overflow-hidden 
                transition-all duration-300 cursor-pointer flex-shrink-0
                ${
                  currentIndex.current === index
                    ? "ring-2 ring-blue-500 ring-offset-2 ring-offset-black/50 scale-110"
                    : "opacity-50 hover:opacity-100 hover:scale-105"
                }
              `}
              onClick={(e) => {
                e.stopPropagation();
                currentIndex.current = index;
                setCurrentPicture(p);
              }}
            >
              <Image
                fill
                src={BASE_URL + p.picture}
                alt={p.caption || "تصویر بندانگشتی"}
                className="object-cover"
                unoptimized
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};