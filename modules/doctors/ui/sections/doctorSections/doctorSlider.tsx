"use client";

import Image from "next/image";
import Carousel from "react-material-ui-carousel";
import { Paper } from "@mui/material";

import { doctorSlides } from "@/constants/fakeData";

// TODO:Check the Crousel functionality in initial page load
export function DoctorSliderSection() {
  return (
    <section>
      <Carousel
        animation="slide"
        duration={500}
        autoPlay={false}
        navButtonsProps={{
          className: "!bg-primary  hover:!opacity-100 !text-gray-50",
          style: {
            transform: "rotateY(180deg)",
          },
        }}
        indicatorContainerProps={{
          className: "!absolute !bottom-2 z-10 !space-x-1",
        }}
        activeIndicatorIconButtonProps={{
          className: "!text-primary",
        }}
        indicatorIconButtonProps={{
          className: "hover:!text-primary/60",
        }}
        className="rounded-xl overflow-hidden"
      >
        {doctorSlides.map((ds, index) => (
          <Paper key={index} className="relative w-full h-[400px]">
            <Image
              src={ds.src}
              fill
              alt={ds.alt}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
            />
          </Paper>
        ))}
      </Carousel>
    </section>
  );
}
