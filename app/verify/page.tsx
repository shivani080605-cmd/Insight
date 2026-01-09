"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { auth, db } from "@/lib/firebase";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, getDoc, deleteDoc, setDoc } from "firebase/firestore";
import toast from "react-hot-toast";

export default function VerifyPage() {
  const router = useRouter();
  const email = useSearchParams().get("email") || "";

  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [userData, setUserData] = useState<any>(null);
  const [verified, setVerified] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [error, setError] = useState("");
  const [showLoginBtn, setShowLoginBtn] = useState(false);

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  // 📥 Fetch OTP
  useEffect(() => {
    if (!email) return;

    const fetchOtp = async () => {
      const snap = await getDoc(doc(db, "email_verification", email));
      if (snap.exists()) {
        setUserData(snap.data());
      } else {
        toast.error("⚠️ No OTP found for this email");
      }
    };

    fetchOtp();
  }, [email]);

  // 🔢 Focus first OTP box
  useEffect(() => {
    otpRefs.current[0]?.focus();
  }, []);

  // 🔢 OTP typing
  const handleOtpChange = (i: number, val: string) => {
    if (!/^\d?$/.test(val)) return;

    const copy = [...otp];
    copy[i] = val;
    setOtp(copy);

    if (val && i < 5) otpRefs.current[i + 1]?.focus();
  };

  // 📋 Paste OTP
  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData("text").trim();
    if (!/^\d{6}$/.test(pasted)) return;

    setOtp(pasted.split(""));
    otpRefs.current[5]?.focus();
  };

  // ✅ Verify OTP
  const handleVerifyOtp = () => {
    if (!userData) return setError("⚠️ Verification data missing");

    const enteredCode = otp.join("");
    if (enteredCode !== userData.code) {
      setError("❌ Incorrect OTP");
      return;
    }

    const createdAt = userData.createdAt?.toDate?.().getTime();
    if (!createdAt) {
      setError("⚠️ Invalid OTP timestamp");
      return;
    }

    if (Date.now() - createdAt > 10 * 60 * 1000) {
      setError("⏳ OTP expired");
      return;
    }

    setVerified(true);
    setError("");
  };

  // 🏡 Complete Signup
  const handleSignup = async () => {
    if (!name || !password || !confirmPassword) {
      setError("⚠️ Fill all fields");
      return;
    }

    if (password !== confirmPassword) {
      setError("❌ Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("❌ Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    setError("");
    setShowLoginBtn(false);

    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(cred.user, { displayName: name });

      await deleteDoc(doc(db, "email_verification", email));

      toast.success("☑️ Signup completed! Please login");
      router.replace("/login");
    } catch (err: any) {
      if (err.code === "auth/email-already-in-use") {
        setError("⚠️ This email is already registered.");
        setShowLoginBtn(true);
      } else if (err.code === "auth/weak-password") {
        setError("❌ Password must be at least 6 characters");
      } else {
        setError("⚠️ Signup failed. Try again.");
      }
    }

    setLoading(false);
  };

  // 🔄 Resend OTP
  const handleResend = async () => {
    if (!email) return;

    setResendLoading(true);
    try {
      const newCode = Math.floor(100000 + Math.random() * 900000).toString();

      await setDoc(doc(db, "email_verification", email), {
        code: newCode,
        createdAt: new Date(),
      });

      const formData = new FormData();
      formData.append("email", "shivani080605@gmail.com");
      formData.append("subject", "🔐 Your OTP for Insighta Signup");
      formData.append(
        "message",
        `Hello 👋,

Your 6-digit verification code is: ${newCode}
This code will expire in 10 minutes.

If you didn’t request this, ignore this email.

🏡 Regards,
Insighta Team`
      );

      await fetch("https://formsubmit.co/ajax/shivani080605@gmail.com", {
        method: "POST",
        body: formData,
      });

      toast.success("📨 OTP resent!");
      setOtp(["", "", "", "", "", ""]);
      otpRefs.current[0]?.focus();
    } catch {
      toast.error("❌ Failed to resend OTP");
    }

    setResendLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-yellow-100 p-4">
      <div className="bg-white p-8 rounded-2xl w-full max-w-md shadow-xl">
        {!verified ? (
          <>
            <h2 className="text-xl font-bold text-center mb-4">
              📨 Verify Your Email
            </h2>

            <p className="text-center text-gray-600 mb-4">
              Enter the 6-digit code sent to <b>{email}</b>
            </p>

            <div className="flex gap-2 justify-center mb-4">
              {otp.map((d, i) => (
                <input
                  key={i}
                  value={d}
                  maxLength={1}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  onPaste={handlePaste}
                  ref={(el) => void (otpRefs.current[i] = el)}
                  className="w-12 h-12 text-center border rounded-xl text-lg"
                />
              ))}
            </div>

            {error && <p className="text-red-600 mb-3">{error}</p>}

            <button
              onClick={handleVerifyOtp}
              disabled={otp.join("").length < 6}
              className="w-full bg-green-500 text-white py-3 rounded-xl mb-2"
            >
              ✅ Verify OTP
            </button>

            <button
              onClick={handleResend}
              disabled={resendLoading}
              className="w-full bg-yellow-400 text-white py-2 rounded-xl"
            >
              {resendLoading ? "⏳ Resending..." : "🔄 Resend OTP"}
            </button>
          </>
        ) : (
          <>
            <h2 className="text-xl font-bold text-center mb-4">
              🏡 Complete Signup
            </h2>

            <input
              placeholder="👤 Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full mb-3 px-4 py-2 border rounded-xl"
            />

            <input
              type="password"
              placeholder="🔒 Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mb-3 px-4 py-2 border rounded-xl"
            />

            <input
              type="password"
              placeholder="🔐 Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full mb-4 px-4 py-2 border rounded-xl"
            />

            {error && <p className="text-red-600 mb-3">{error}</p>}

            <button
              onClick={handleSignup}
              disabled={loading}
              className="w-full bg-green-500 text-white py-3 rounded-xl"
            >
              {loading ? "⏳ Signing up..." : "☑️ Sign Up"}
            </button>

            {showLoginBtn && (
              <button
                onClick={() => router.push("/login")}
                className="w-full mt-3 bg-blue-500 text-white py-2 rounded-xl"
              >
                🔑 Go to Login
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
