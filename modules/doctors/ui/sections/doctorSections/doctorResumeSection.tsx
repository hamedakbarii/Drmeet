import { CarouselProvider } from "@/components/providers/carouselProvider";

import { BlogItem } from "../../components/blogItem";

import { doctors } from "@/constants/fakeData";
import { IGetDoctorByIdResponse } from "@/services/doctors/models/IGetDoctorByIdResponse";

interface DoctorResumeSectionProps {
  doctor: IGetDoctorByIdResponse;
}

const responsive = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 3000 },
    items: 6,
  },
  desktop: {
    breakpoint: { max: 1920, min: 1280 },
    items: 5,
  },
  tablet: {
    breakpoint: { max: 1280, min: 900 },
    items: 3,
  },
  medium: {
    breakpoint: { max: 900, min: 640 },
    items: 2,
  },
  mobile: {
    breakpoint: { max: 640, min: 0 },
    items: 1,
  },
};

export const DoctorResumeSection = ({ doctor }: DoctorResumeSectionProps) => {
  // TODO: Add doctor Resume
  return (
    <section className="space-y-5">
      <h2 className="text-lg text-slate-700 font-semibold text-center">
        نمونه کار
      </h2>
      <CarouselProvider
        responsive={responsive}
        draggable
        rtl
        ssr
        keyBoardControl
        swipeable
        className="w-full max-w-xs mx-auto sm:mx-0 sm:max-w-full"
      >
        {Array.from({ length: 10 }).map((_, index) => (
          <BlogItem key={index} doctor={doctor} />
        ))}
      </CarouselProvider>
    </section>
  );
};
