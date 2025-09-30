import Carousel from "@/components/Carousel";
import Functions from "@/components/Functions";
import Gallery from "@/components/Gallery";
import Navbar from "@/components/Navbar";

import React from "react";

const page = () => {
  return (
    <div className="dark:bg-drk-bg-light bg-bg-light w-full min-h-screen flex items-center flex-col">
      <Navbar />
      <Carousel />
      <Functions />
      <Gallery />
    </div>
  );
};

export default page;
