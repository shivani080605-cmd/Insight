"use client";

import { useState } from "react";
import { db } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

// 🔢 Generate 6-digit OTP
const generateCode = () =>
  Math.floor(100000 + Math.random() * 900000).toString();

export default function SignupPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 📩 Send OTP to email using FormSubmit
  const handleSendCode = async () => {
    setError("");

    if (!email) {
      setError("⚠️ Please enter your email address!");
      return;
    }

    setLoading(true);
    try {
      const code = generateCode();

      // 💾 Save OTP in Firestore
      await setDoc(doc(db, "email_verification", email), {
        code,
        createdAt: new Date(),
      });

      // 📩 Send OTP using FormSubmit
      const formData = new FormData();
      formData.append("email", "shivani080605@gmail.com"); // your FormSubmit email
      formData.append("subject", "🔐 Your OTP for Insighta Signup");
      formData.append(
        "message",
        `Hello 👋,

Your 6-digit verification code is: ${code}
This code will expire in 10 minutes.

If you didn’t request this, please ignore this email.

🏡 Regards,
Insighta Team`
      );

      await fetch("https://formsubmit.co/ajax/shivani080605@gmail.com", {
        method: "POST",
        body: formData,
      });

      toast.success("📨 OTP sent! Check your inbox ✉️");
      router.push(`/verify?email=${encodeURIComponent(email)}`);
    } catch (err) {
      console.error(err);
      setError("❌ Failed to send OTP. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-50 via-orange-100 to-yellow-200 p-4">
      <div className="bg-white p-8 rounded-2xl w-full max-w-md shadow-2xl">
        <h1 className="text-2xl font-bold text-center mb-6 text-yellow-800">
          📧 Signup – Email Verification
        </h1>

        <input
          type="email"
          placeholder="📩 Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 px-4 py-3 border border-yellow-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500"
        />

        {error && <p className="text-red-600 mb-3">{error}</p>}

        <button
          onClick={handleSendCode}
          disabled={loading}
          className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl transition"
        >
          {loading ? "⏳ Sending OTP..." : "🔐 Send Verification Code"}
        </button>
      </div>
    </div>
  );
}
