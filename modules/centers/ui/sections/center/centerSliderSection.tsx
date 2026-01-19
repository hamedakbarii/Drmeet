import Image from "next/image";
import { Paper } from "@mui/material";

import { CarouselProvider } from "@/common/providers/carouselProvider";

import { CenterBanner } from "./centerBanner";

import { IGetCenterByIdResponse } from "@/modules/centers/services/models/IGetCenterByIdResponse";

import "react-multi-carousel/lib/styles.css";

interface CenterSliderSectionProps {
  name: string;
  mainPicture: string | null;
  sliders: IGetCenterByIdResponse["centerSliders"] | null;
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

export const CenterSliderSection = ({
  name,
  mainPicture,
  sliders,
}: CenterSliderSectionProps) => {
  if (!sliders) return null;

  const centerSliders = sliders.map((item, index) => ({
    id: index,
    src: BASE_URL + item.imagePath,
    alt: item.title,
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
        <Paper className="relative w-full h-80 sm:h-[400px] !shadow-none !drop-shadow-none !border-none">
          <CenterBanner name={name} picture={mainPicture} />
        </Paper>
        {centerSliders.map((s) => (
          <Paper
            key={s.id}
            className="relative w-full h-80 sm:h-[400px] !shadow-none !drop-shadow-none !border-none"
          >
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
