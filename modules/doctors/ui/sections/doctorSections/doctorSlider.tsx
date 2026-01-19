import Image from "next/image";
import { Paper } from "@mui/material";

import { getDoctorSliders } from "@/common/services";
import { CarouselProvider } from "@/common/providers/carouselProvider";

import { DoctorBanner } from "./doctorBanner";

import { IGetDoctorByIdResponse } from "@/modules/doctors/services/models/IGetDoctorByIdResponse";
import "react-multi-carousel/lib/styles.css";

interface DoctorSliderSectionProps {
  doctor: IGetDoctorByIdResponse;
}

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL_DRMEET?.replace(/\/api\/?$/, "") ?? "";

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
  doctor,
}: DoctorSliderSectionProps) => {
  const doctorSliders = await getDoctorSliders({
    DoctorId: doctor.id,
    PageNumber: 1,
    PageSize: 3,
  });

  if (!doctorSliders || doctorSliders.list.length === 0)
    return (
      <DoctorBanner
        fullName={doctor.fullName}
        picture={doctor.picture}
        expertise={doctor.expertiseName}
      />
    );

  const doctorSlidesArray = doctorSliders.list.map((item) => ({
    id: item.id,
    src: BASE_URL + item.imagePath,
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
