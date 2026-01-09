"use client";

import { ReactNode } from "react";
import clsx from "clsx";

interface CardProps {
  children: ReactNode;
  shadow?: boolean;
  rounded?: boolean;
  padding?: "sm" | "md" | "lg";
  className?: string;
  bgColor?: string; // optional background color
}

export default function Card({
  children,
  shadow = true,
  rounded = true,
  padding = "md",
  className = "",
  bgColor = "bg-white",
}: CardProps) {
  const paddingClasses = {
    sm: "p-3",
    md: "p-6",
    lg: "p-8",
  };

  return (
    <div
      className={clsx(
        bgColor,
        rounded && "rounded-2xl",
        shadow && "shadow-lg",
        paddingClasses[padding],
        "transition-transform duration-200 hover:scale-[1.02]",
        "border border-gray-200", // subtle border for better separation
        className
      )}
    >
      {children}
    </div>
  );
}
