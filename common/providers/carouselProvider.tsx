"use client";

import { useMediaQuery } from "@mui/material";
import Carousel, { CarouselProps } from "react-multi-carousel";

export const CarouselProvider = ({ children, ...props }: CarouselProps) => {
  const largeScreen = useMediaQuery("(min-width:1024px)");
  return (
    <Carousel {...props} arrows={props.arrows ?? largeScreen}>
      {children}
    </Carousel>
  );
};
