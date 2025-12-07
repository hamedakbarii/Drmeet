import Image from "next/image";
import { Paper } from "@mui/material";

import { CarouselProvider } from "@/common/providers/carouselProvider";

import "react-multi-carousel/lib/styles.css";
import {
  PictureTypes,
  PictureTypesLabel,
} from "@/constants/enums/pictureTypes";
import { CenterBanner } from "./centerBanner";

type IPicture = {
  picture: string;
  pictureType: PictureTypes;
};

interface CenterSliderSectionProps {
  name: string;
  mainPicture: string | null;
  pictures: IPicture[] | null;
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

export const CenterSliderSection = ({
  name,
  mainPicture,
  pictures,
}: CenterSliderSectionProps) => {
  if (!pictures) return null;

  const doctorSlidesArray = pictures.map((item, index) => ({
    id: index,
    src: "data:image/png;base64," + item.picture,
    alt: PictureTypesLabel[item.pictureType],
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
        {doctorSlidesArray.map((s) => (
          <Paper key={s.id} className="relative w-full h-80 sm:h-[400px] !shadow-none !drop-shadow-none !border-none">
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
