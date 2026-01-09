import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { email, code } = await req.json();

    if (!email || !code) {
      return NextResponse.json(
        { success: false, error: "Missing email or code ⚠️" },
        { status: 400 }
      );
    }

    // Prepare FormData for FormSubmit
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

    // Send email via FormSubmit
    const response = await fetch("https://formsubmit.co/ajax/shivani080605@gmail.com", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error("FormSubmit failed");
    }

    return NextResponse.json({ success: true, message: "📨 OTP sent successfully!" });
  } catch (err) {
    console.error("❌ FormSubmit Error:", err);
    return NextResponse.json(
      { success: false, error: "Failed to send OTP ❌" },
      { status: 500 }
    );
  }
}
