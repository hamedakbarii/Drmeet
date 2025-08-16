import Image from "next/image";
import { Paper } from "@mui/material";

import { getDoctorSliders } from "@/common/services";

import { CarouselProvider } from "@/common/providers/carouselProvider";

import "react-multi-carousel/lib/styles.css";
import "../../styles/slider.css";

interface DoctorSliderSectionProps {
  doctorId: string;
}

const responsive = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 3000 },
    items: 1,
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 1,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 1,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
  },
};

export const DoctorSliderSection = async ({
  doctorId,
}: DoctorSliderSectionProps) => {
  const doctorSliders = await getDoctorSliders({
    DoctorId: doctorId,
    PageNumber: 1,
    PageSize: 3,
  });

  if (!doctorSliders)
    return (
      <section className="w-full h-[300px] flex items-center justify-center border border-gray-300 rounded-md">
        محل قرارگیری بنرهای پزشک
      </section>
    );

  const doctorSlidesArray = doctorSliders.list.map((item) => ({
    id: item.id,
    src: "data:image/png;base64," + item.imagePath,
    alt: item.imagePath,
  }));

  return (
    <section>
      <CarouselProvider
        responsive={responsive}
        draggable
        rtl
        ssr
        keyBoardControl
        swipeable
        className="rounded-xl z-0"
        showDots
      >
        {doctorSlidesArray.map((s) => (
          <Paper key={s.id} className="relative w-full h-80 sm:h-[400px]">
            <Image
              loading="eager"
              priority
              src={s.src}
              fill
              alt={s.alt}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
            />
          </Paper>
        ))}
      </CarouselProvider>
    </section>
  );
};
