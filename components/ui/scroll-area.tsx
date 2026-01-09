"use client";

import { ReactNode } from "react";
import clsx from "clsx";

interface ScrollAreaProps {
  children: ReactNode;
  className?: string;
  height?: string; // Tailwind height class e.g., "h-64", "h-80"
  rounded?: boolean; // optional rounded corners
  scrollbarColor?: string; // e.g., "purple-500"
}

export default function ScrollArea({
  children,
  className,
  height = "h-64",
  rounded = true,
  scrollbarColor = "purple-500",
}: ScrollAreaProps) {
  return (
    <div
      role="region"
      aria-label="Scrollable area"
      className={clsx(
        "overflow-y-auto scrollbar-thin scrollbar-track-gray-200",
        `scrollbar-thumb-${scrollbarColor}`,
        rounded && "rounded-lg",
        height,
        className
      )}
    >
      {children}
    </div>
  );
}
