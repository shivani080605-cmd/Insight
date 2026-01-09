"use client";

import { ReactNode } from "react";

export default function LogoutLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center 
                    bg-gradient-to-br from-purple-200 via-pink-200 to-yellow-200 p-6">
      {children}
    </div>
  );
}
