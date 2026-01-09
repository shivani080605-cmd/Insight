"use client";

import { ReactNode } from "react";

export default function LoginLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center justify-center min-h-screen relative overflow-hidden p-6
                    bg-gradient-to-br from-blue-200 via-teal-300 to-green-200">
      {/* Vertical lines background overlay */}
      <div className="absolute inset-0 bg-[repeating-linear-gradient(to right, rgba(255,255,255,0.3), rgba(255,255,255,0.3) 1px, transparent 1px, transparent 20px)] pointer-events-none"></div>

      {/* Centered children (login card) */}
      <div className="relative z-10 w-full max-w-md">{children}</div>
    </div>
  );
}
