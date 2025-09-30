import { ChevronDown } from "lucide-react";
import React from "react";
import {
  CameraIcon,
  EditIcon,
  ImageIcon,
  MicIcon,
  MotionIcon,
  PenIcon,
  WandIcon,
} from "./Icons";
import Image from "next/image";

const Functions = () => {
  return (
    <div className="w-full">
      <div className="flex w-full justify-between items-center px-10 my-10">
        <h2 className=" font-medium">Generate</h2>
        <span className="text-blue-600 text-large cursor-pointer flex items-center gap-1 ">
          <ChevronDown className="size-5" />
          <span className="">Show all</span>
        </span>
      </div>

      <div className="grid place-items-center sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 w-[98%] p-5 sm:gap-5 gap-8">
        {/* item */}
        <div className=" flex gap-3 items-center">
          <div className="icon-btn image-icon-btn ">
            <ImageIcon className="size-10 invert-100" />
          </div>
          <div className="flex flex-col text-medium ">
            <div className="flex items-center gap-2">
              <h3 className="font-medium">Image</h3>
              <span className="badge bg-blue-600 text-drk-text p-1 px-3 rounded-full text-small ">
                New
              </span>
            </div>
            <p className="">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure, ad!
            </p>
          </div>
          <span className="text-medium font-medium text-text-muted">Open</span>
        </div>

        {/* item */}
        <div className=" flex gap-3 items-center">
          <div className="icon-btn camera-icon-btn">
            <CameraIcon className="size-10 invert-100" />
          </div>
          <div className="flex flex-col text-medium ">
            <div className="flex items-center gap-2">
              <h3 className="font-medium">Video</h3>
            </div>
            <p className="text-medium">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure, ad!
            </p>
          </div>
          <span className="text-medium font-medium text-text-muted">Open</span>
        </div>

        {/* item */}
        <div className=" flex gap-3 items-center">
          <div className="icon-btn pen-icon-btn">
            <PenIcon className="size-10 invert-100" />
          </div>
          <div className="flex flex-col text-medium ">
            <div className="flex items-center gap-2">
              <h3 className="font-medium">Realtime</h3>
            </div>
            <p className="text-medium">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure, ad!
            </p>
          </div>
          <span className="text-medium font-medium text-text-muted">Open</span>
        </div>

        {/* item */}
        <div className=" flex gap-3 items-center">
          <div className="icon-btn wand-icon-btn">
            <WandIcon className="size-10 invert-100" />
          </div>
          <div className="flex flex-col text-medium ">
            <div className="flex items-center gap-2">
              <h3 className="font-medium">Enhancer</h3>
              <span className="badge bg-blue-600 text-drk-text p-1 px-3 rounded-full text-small ">
                New
              </span>
            </div>
            <p className="text-medium">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure, ad!
            </p>
          </div>
          <span className="text-medium font-medium text-text-muted">Open</span>
        </div>

        {/* item */}
        <div className=" flex gap-3 items-center">
          <div className="edit-icon-btn icon-btn  ">
            <EditIcon className="size-10 invert-100" />
          </div>
          <div className="flex flex-col text-medium ">
            <div className="flex items-center gap-2">
              <h3 className="font-medium">Edit</h3>
              <span className="badge bg-blue-600 text-drk-text p-1 px-3 rounded-full text-small ">
                New
              </span>
            </div>
            <p className="text-medium">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure, ad!
            </p>
          </div>
          <span className="text-medium font-medium text-text-muted">Open</span>
        </div>

        {/* item */}
        <div className=" flex gap-3 items-center">
          <div className="icon-btn mic-icon-btn ">
            <MicIcon className="size-10 invert-100" />
          </div>
          <div className="flex flex-col text-medium ">
            <div className="flex items-center gap-2">
              <h3 className="font-medium">Video Lipsync</h3>
              <span className="badge bg-blue-600 text-drk-text p-1 px-3 rounded-full text-small ">
                New
              </span>
            </div>
            <p className="text-medium">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure, ad!
            </p>
          </div>
          <span className="text-medium font-medium text-text-muted">Open</span>
        </div>

        {/* item */}
        <div className=" flex gap-3 items-center">
          <div className="icon-btn motion-icon-btn ">
            <MotionIcon className="size-12 invert-100" />
          </div>
          <div className="flex flex-col text-medium ">
            <div className="flex items-center gap-2">
              <h3 className="font-medium">Motion Transfer</h3>
              <span className="badge bg-blue-600 text-drk-text p-1 px-3 rounded-full text-small ">
                New
              </span>
            </div>
            <p className="text-medium">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure, ad!
            </p>
          </div>
          <span className="text-medium font-medium text-text-muted">Open</span>
        </div>

        {/* item */}
        <div className=" flex gap-3 items-center">
          <div className="icon-btn train-icon-btn ">
            <Image
              src={"/assets/images/training.svg"}
              width={50}
              height={50}
              alt="train icon"
              className="size-12"
            />{" "}
          </div>
          <div className="flex flex-col text-medium ">
            <div className="flex items-center gap-2">
              <h3 className="font-medium">Train</h3>
            </div>
            <p className="text-medium">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure, ad!
            </p>
          </div>
          <span className="text-medium font-medium text-text-muted">Open</span>
        </div>
      </div>
    </div>
  );
};

export default Functions;
