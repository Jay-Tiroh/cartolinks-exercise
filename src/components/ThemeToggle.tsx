"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { setTheme } = useTheme();

  return (
    <div className="flex items-center fill-drk-bg-dark  cursor-pointer justify-center ">
      <Sun
        className="size-7 fill-inherit hidden dark:block"
        onClick={() => setTheme("light")}
      />
      <Moon
        onClick={() => setTheme("dark")}
        className="size-7 fill-inherit dark:hidden block"
      />
    </div>
  );
}
