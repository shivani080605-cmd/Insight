"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to Signup page instead of Login
    const timer = setTimeout(() => {
      router.replace("/signup");
    }, 100); // short delay

    return () => clearTimeout(timer);
  }, [router]); 

  return (
    <div className="flex items-center justify-center min-h-screen relative overflow-hidden p-6
                    bg-gradient-to-br from-blue-200 via-teal-300 to-green-200">
      
      {/* Vertical lines background overlay */}
      <div className="absolute inset-0 bg-[repeating-linear-gradient(to right, rgba(255,255,255,0.3), rgba(255,255,255,0.3) 1px, transparent 1px, transparent 20px)] pointer-events-none"></div>

      {/* Centered content */}
      <div className="relative z-10 w-full max-w-md flex flex-col items-center justify-center">
        <p className="text-gray-700 mb-4 text-lg">⏳ Redirecting to signup...</p>
        <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
      </div>
    </div>
  );
}
