import Image from "next/image";
import { Paper } from "@mui/material";

import { CarouselProvider } from "@/components/providers/carouselProvider";

import { doctorSlides } from "@/constants/fakeData";

import "react-multi-carousel/lib/styles.css";
import "../../styles/slider.css";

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

// TODO:Check the Crousel functionality in initial page load
export function DoctorSliderSection() {
  return (
    <section>
      <CarouselProvider
        responsive={responsive}
        draggable
        rtl
        ssr
        keyBoardControl
        swipeable
        className="rounded-xl"
        showDots
      >
        {doctorSlides.map((ds, index) => (
          <Paper key={index} className="relative w-full h-80 sm:h-[400px]">
            <Image
              loading="eager"
              priority
              src={ds.src}
              fill
              alt={ds.alt}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
            />
          </Paper>
        ))}
      </CarouselProvider>
    </section>
  );
}
