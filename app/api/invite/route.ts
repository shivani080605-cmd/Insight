// app/api/send-invite/route.ts
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import {
  doc,
  setDoc,
  serverTimestamp,
  getDocs,
  query,
  where,
  collection,
} from "firebase/firestore";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const { name, email, address } = await req.json();

    if (!name || !email || !address) {
      return NextResponse.json(
        { error: "Name, email, address required" },
        { status: 400 }
      );
    }

    // Check if invite already exists
    const q = query(collection(db, "invites"), where("email", "==", email));
    const existing = await getDocs(q);
    if (!existing.empty) {
      return NextResponse.json({ error: "Invite already sent" }, { status: 400 });
    }

    // Generate unique invite ID (optional)
    const inviteId =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : Math.random().toString(36).substring(2, 10);

    // Save invite in Firestore
    await setDoc(doc(db, "invites", inviteId), {
      name,
      email,
      address,
      status: "pending",
      createdAt: serverTimestamp(),
    });

    // Send email via Nodemailer
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, // Gmail App Password
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: `🎉 You're invited, ${name}!`,
      html: `
        <p>Hi ${name},</p>
        <p>You have been invited to join our platform.</p>
        <p>Thanks,<br/>Invite Team</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Invite Error:", err);
    return NextResponse.json(
      { error: "Failed to send invite" },
      { status: 500 }
    );
  }
}
