import { CarouselProvider } from "@/common/providers/carouselProvider";

import { BlogItem } from "./blogItem";
import { getDoctorBlogs } from "@/common/services";

interface DoctorBlogsSliderProps {
  doctorId: number;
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

export const DoctorBlogsSlider = async ({
  doctorId,
}: DoctorBlogsSliderProps) => {
  const doctorBlogs = await getDoctorBlogs({
    DoctorId: doctorId,
    PageNumber: 1,
    PageSize: 10,
  });

  if (!doctorBlogs || doctorBlogs.list.length === 0)
    return (
      <div className="border border-gray-200 rounded-sm p-6 flex items-center justify-center">
        <p className="text-gray-500 text-sm">مقاله‌ای برای نمایش وجود ندارد</p>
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
        {doctorBlogs.list.map((blog) => (
          <BlogItem key={blog.id} blog={blog} />
        ))}
      </CarouselProvider>
    </div>
  );
};
