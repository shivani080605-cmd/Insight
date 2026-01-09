"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import Dashboard from "@/components/dashboard";

export default function DashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        // ❌ Not logged in → redirect to login
        router.push("/login");
      } else {
        // ✅ Logged in → allow dashboard
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [router]);

  // 🔄 While checking auth state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg font-semibold text-gray-600">
          🔄 Checking authentication...
        </p>
      </div>
    );
  }

  // ✅ Authenticated
  return <Dashboard />;
}
