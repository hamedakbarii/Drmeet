import { CarouselProvider } from "@/common/providers/carouselProvider";

import { getCenterBlogs } from "@/common/services";

import { BlogItem } from "./blogItem";

interface CenterBlogsSliderProps {
  centerId: string;
}

const responsive = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 3000 },
    items: 4,
  },
  desktop: {
    breakpoint: { max: 1920, min: 1280 },
    items: 3,
  },
  tablet: {
    breakpoint: { max: 1280, min: 640 },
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

  if (!centerBlogs)
    return (
      <div className="border border-gray-300 rounded-sm flex items-center justify-center">
        مرکز مقاله‌ای منتشر نکرده است
      </div>
    );

  return (
    <div>
      <CarouselProvider
        responsive={responsive}
        draggable
        rtl
        ssr
        keyBoardControl
        swipeable
        className="w-full max-w-xs mx-auto sm:mx-0 sm:max-w-full"
      >
        {centerBlogs.list.map((blog) => (
          <BlogItem key={blog.id} blog={blog} />
        ))}
      </CarouselProvider>
    </div>
  );
};
