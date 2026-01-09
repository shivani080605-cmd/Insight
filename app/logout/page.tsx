
"use client";

import { useState, useEffect } from "react";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";

export default function LogoutPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogout = async () => {
    setLoading(true);
    setError("");

    try {
      await signOut(auth); // Sign out from Firebase
      router.push("/login"); // Redirect to login
    } catch (err: any) {
      setError("⚠️ Something went wrong. Please try again.");
    }

    setLoading(false);
  };

  // Optional: auto logout when page loads
  useEffect(() => {
    handleLogout();
  }, []);

  return (
    <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md text-center">
      <h1 className="text-4xl font-bold text-purple-700 mb-4">👋 Logging out...</h1>
      <p className="text-gray-700 mb-6 text-lg">
        Please wait while we log you out securely.
      </p>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      <button
        onClick={handleLogout}
        disabled={loading}
        className="w-full bg-purple-500 text-white py-3 rounded-xl hover:bg-purple-600 transition mb-2 font-bold shadow-lg"
      >
        {loading ? "⏳ Logging out..." : "🔒 Logout"}
      </button>
    </div>
  );
}
