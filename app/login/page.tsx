"use client";

import { useState, useEffect } from "react";
import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  // 🔑 LOGIN
  const handleLogin = async () => {
    setLoading(true);
    setError("");
    setSuccess("");

    if (!email || !password) {
      setError("Please enter email and password ⚠️");
      setLoading(false);
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/dashboard");
    } catch (err: any) {
      let message = "password incoreect! ❌";
      if (err.code === "auth/user-not-found") message = "User not found 🚫";
      else if (err.code === "auth/wrong-password") message = "Wrong password 🔑";
      else if (err.code === "auth/invalid-email") message = "Invalid email 📧";
      setError(message);
    }

    setLoading(false);
  };

  // 🔁 FORGOT PASSWORD
  const handleForgotPassword = async () => {
    setError("");
    setSuccess("");

    if (!email) {
      setError("Please enter your email to reset password 📧");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      setSuccess("Password reset email sent! 📩 Check your inbox.");
    } catch (err: any) {
      let message = "Failed to send reset email ❌";
      if (err.code === "auth/user-not-found")
        message = "No account found with this email 🚫";
      setError(message);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center 
                    bg-gradient-to-br from-purple-300 via-purple-400 to-purple-600 overflow-hidden">

      {/* Floating shapes */}
      <div className="absolute w-96 h-96 bg-purple-400 opacity-30 rounded-full top-[-50px] left-[-50px]"></div>
      <div className="absolute w-72 h-72 bg-purple-500 opacity-20 rounded-full bottom-[-60px] right-[-40px]"></div>

      {/* Card */}
      <div
        className={`relative bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md transition-all duration-700 ${
          animate ? "opacity-100 scale-100" : "opacity-0 scale-90"
        }`}
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          🔐 Login – Insighta 🏢
        </h1>

        {/* Email */}
        <div className="relative mb-4">
          <span className="absolute left-3 top-3 text-purple-500">📧</span>
          <input
            type="email"
            placeholder="Email ID"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-purple-300 focus:ring-2 focus:ring-purple-200"
          />
        </div>

        {/* Password */}
        <div className="relative mb-2">
          <span className="absolute left-3 top-3 text-purple-500">🔒</span>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-purple-300 focus:ring-2 focus:ring-purple-200"
          />
        </div>

        {/* Forgot Password */}
        <p
          onClick={handleForgotPassword}
          className="text-right text-sm text-purple-600 cursor-pointer hover:underline mb-4"
        >
          Forgot password?
        </p>

        {/* Messages */}
        {error && <p className="text-red-500 mb-3">⚠️ {error}</p>}
        {success && <p className="text-green-600 mb-3">✅ {success}</p>}

        {/* Login Button */}
        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white py-3 rounded-xl font-bold shadow-lg hover:from-purple-600 hover:to-purple-700 transition"
        >
          {loading ? "⏳ Logging in..." : "🔑 Login"}
        </button>

        {/* Signup */}
        <p className="text-center text-gray-600 mt-4">
          Don't have an account?{" "}
          <span
            onClick={() => router.push("/signup")}
            className="font-semibold cursor-pointer hover:underline text-purple-600"
          >
            ✈️ Sign Up
          </span>
        </p>
      </div>
    </div>
  );
}
