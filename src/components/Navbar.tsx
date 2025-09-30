"use client";
import { BellIcon, ChevronDown, Headset, LucideImagePlus } from "lucide-react";
import Image from "next/image";
import React from "react";
import {
  CameraIcon,
  EditIcon,
  FileIcon,
  HomeIcon,
  ImageIcon,
  PenIcon,
  WandIcon,
} from "./Icons";
import { ThemeToggle } from "./ThemeToggle";

const Navbar = () => {
  return (
    <div className="flex justify-between w-full lg:max-w-[95%] px-5  my-5 mx-auto ">
      <div className="flex items-center gap-8 w-fit ">
        {/* Logo */}
        <div className="logo">
          <svg
            aria-label="Krea Logo"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            className="dark:invert-100 size-10"
          >
            <path
              d="M8.34 1.266c1.766-.124 3.324 1.105 3.551 2.802.216 1.612-.887 3.171-2.545 3.536-.415.092-.877.066-1.317.122a4.63 4.63 0 0 0-2.748 1.34l-.008.004-.01-.001-.006-.005-.003-.009q0-.009.005-.016a.04.04 0 0 0 .007-.022 438 438 0 0 1-.01-4.541c.003-1.68 1.33-3.086 3.085-3.21"
              className="dark:invert-100"
            ></path>
            <path
              d="M8.526 15.305c-2.247-.018-3.858-2.23-3.076-4.3a3.31 3.31 0 0 1 2.757-2.11c.384-.04.845-.03 1.215-.098 1.9-.353 3.368-1.806 3.665-3.657.066-.41.031-.9.128-1.335.449-2.016 2.759-3.147 4.699-2.236 1.011.476 1.69 1.374 1.857 2.447q.051.33.034.818c-.22 5.842-5.21 10.519-11.279 10.47m2.831.93a.04.04 0 0 1-.021-.02l-.001-.006.002-.006q0-.003.003-.004l.006-.003q3.458-.792 5.992-3.185.045-.042.083.007c.27.357.554.74.78 1.106a10.6 10.6 0 0 1 1.585 4.89q.037.53.023.819c-.084 1.705-1.51 3.08-3.31 3.09-1.592.01-2.992-1.077-3.294-2.597-.072-.36-.05-.858-.11-1.238q-.282-1.755-1.715-2.84zm-3.369 6.64c-1.353-.235-2.441-1.286-2.684-2.593a5 5 0 0 1-.05-.817V15.14q0-.021.016-.007c.884.786 1.814 1.266 3.028 1.346l.326.01c1.581.051 2.92 1.087 3.229 2.592.457 2.225-1.557 4.195-3.865 3.793"
              className="dark:invert-100"
            ></path>
          </svg>
          <span className="sr-only">Krea Logo</span>
        </div>

        <div className="profile flex items-end gap-2 cursor-pointer">
          <Image
            src={"/assets/images/profile.jpg"}
            alt="Profile"
            width={50}
            height={50}
            className="size-11 rounded-md object-cover"
          />

          <div className="name flex items-center gap-1 text-text-muted dark:text-drk-text-muted text-large font-medium">
            <span>jibberishname </span> <ChevronDown className="size-5" />{" "}
          </div>
        </div>
      </div>

      {/* tools */}
      <div className="flex items-center    ">
        <div className="bg-bg dark:bg-drk-bg p-3 rounded-2xl sm:flex hidden  justify-between w-full max-w-[35rem]  ">
          <div className=" px-5 py-3 rounded-2xl bg-bg-light shadow-xs flex items-center cursor-pointer">
            <HomeIcon />
          </div>
          <div className="px-5 py-3 rounded-2xl hover:bg-bg-dark/80 flex items-center cursor-pointer">
            <ImageIcon />
          </div>
          <div className="px-5 py-3 rounded-2xl hover:bg-bg-dark/80  flex items-center cursor-pointer">
            <CameraIcon />
          </div>
          <div className="px-5 py-3 rounded-2xl hover:bg-bg-dark/80  flex items-center cursor-pointer">
            <WandIcon />
          </div>
          <div className="px-5 py-3 rounded-2xl hover:bg-bg-dark/80  flex items-center cursor-pointer">
            <PenIcon />
          </div>
          <div className="px-5 py-3 rounded-2xl hover:bg-bg-dark/80  flex items-center cursor-pointer">
            <EditIcon />
          </div>
          <div className="px-5 py-3 rounded-2xl hover:bg-bg-dark/80  flex items-center cursor-pointer">
            <FileIcon />
          </div>
        </div>
      </div>

      {/* others */}
      <div className="md:flex items-center gap-3 hidden">
        <div className="flex items-center gap-2 bg-bg dark:bg-drk-bg-light p-2 rounded-xl px-4 cursor-pointer">
          <LucideImagePlus className="size-7  rounded-lg cursor-pointer" />
          <span className="text-text-muted dark:text-drk-text-muted text-large font-medium hidden lg:inline">
            Gallery
          </span>
        </div>
        <div className="flex items-center gap-2 dark:bg-drk-bg-light bg-bg p-2 rounded-xl px-4 cursor-pointer">
          <Headset className="size-7 rounded-lg cursor-pointer" />
          <span className="text-text-muted dark:text-drk-text-muted text-large font-medium hidden lg:inline">
            Support
          </span>
        </div>
        <BellIcon className="size-7 cursor-pointer fill-drk-bg " />

        <ThemeToggle />
      </div>
      <div className="md:hidden flex items-center gap-3">
        <ThemeToggle />
      </div>
    </div>
  );
};

export default Navbar;
