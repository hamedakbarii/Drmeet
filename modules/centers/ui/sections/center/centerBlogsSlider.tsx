import { CarouselProvider } from "@/common/providers/carouselProvider";

import { getCenterBlogs } from "@/common/services";

import { BlogItem } from "./blogItem";

import { ResponsiveType } from "react-multi-carousel";

interface CenterBlogsSliderProps {
  centerId: number;
}

const responsive: ResponsiveType = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 1920 },
    items: 5,
  },
  desktop: {
    breakpoint: { max: 1920, min: 1280 },
    items: 4,
  },
  smallScreens: {
    breakpoint: { max: 1280, min: 1024 },
    items: 3,
  },
  tablet: {
    breakpoint: { max: 1024, min: 640 },
    items: 2,
  },
  mobile: {
    breakpoint: { max: 640, min: 0 },
    items: 1,
  },
};

export const CenterBlogsSlider = async ({
  centerId,
}: CenterBlogsSliderProps) => {
  const centerBlogs = await getCenterBlogs({
    CenterId: centerId,
    PageNumber: 1,
    PageSize: 10,
  });

  if (!centerBlogs || centerBlogs.list.length === 0) {
    return (
      <div className="border border-gray-200 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 bg-gray-50">
        <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6m-6 4h6" />
        </svg>
        <p className="text-gray-500 font-medium">مرکز مقاله‌ای منتشر نکرده است</p>
        <p className="text-sm text-gray-400">به زودی مقالات جدید منتشر خواهد شد</p>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden">
      <CarouselProvider
        responsive={responsive}
        draggable
        rtl
        ssr
        keyBoardControl
        swipeable
        className="w-full"
        containerClass="!w-full !px-0"
        itemClass="!px-2 md:!px-3"
      >
        {centerBlogs.list.map((blog) => (
          <BlogItem key={blog.id} blog={blog} />
        ))}
      </CarouselProvider>
    </div>
  );
};