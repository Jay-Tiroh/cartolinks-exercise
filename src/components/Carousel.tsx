import React from "react";
import "@/embla/embla.css";
import "@/embla/base.css";

import { EmblaOptionsType } from "embla-carousel";
import EmblaCarousel from "@/embla/EmblaCarousel";
const OPTIONS: EmblaOptionsType = {
  align: "start",
  dragFree: true,
  loop: true,
};
const SLIDE_COUNT = 5;
const SLIDES = Array.from(Array(SLIDE_COUNT).keys());

const Carousel = () => {
  return (
    <div className="w-full max-w-[90%] mt-20">
      {" "}
      <EmblaCarousel slides={SLIDES} options={OPTIONS} />
    </div>
  );
};

export default Carousel;
