import { CreditCard, File } from "lucide-react";
import React from "react";

const Gallery = () => {
  return (
    <div className="w-full">
      <div className="flex w-full justify-between items-center px-10 my-10">
        <h2 className=" font-medium">Gallery</h2>
        <div className=" text-large cursor-pointer flex items-center gap-3 ">
          <div className="flex">
            <File className="text-black/85 size-8" />
            <span className="">Legal</span>
          </div>
          <div className="flex items-center gap-1">
            <CreditCard className="text-black/85 size-8" />
            <span className="">Pricing</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
