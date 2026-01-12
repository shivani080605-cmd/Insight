"use client";

import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import {
  collection,
  getDocs,
  query,
  where,
  orderBy,
  doc,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";
import toast from "react-hot-toast";
import Sidebar from "@/components/Sidebar";

interface Member {
  id: string;
  name: string;
  email: string;
  address: string;
  status?: string;
  points?: number;
  device?: string;
  language?: string;
  skillTesting?: string;
  skillDomain?: string;
  inviteLink?: string;
}

export default function InviteMembersPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", address: "" });
  const [filters, setFilters] = useState({
    search: "",
    language: "",
    location: "",
    device: "",
    skillTesting: "",
    skillDomain: "",
  });

  // Fetch members from Firestore
  const fetchMembers = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, "invites"), orderBy("createdAt", "desc"));
      const snap = await getDocs(q);
      const data = snap.docs.map((doc) => ({
        id: doc.id,
        points: Math.floor(Math.random() * 2500),
        status: doc.data().status || "Tester",
        device: ["iPhone 14", "Redmi 10", "Samsung S9", "iPhone 13"][
          Math.floor(Math.random() * 4)
        ],
        language: ["English", "French", "German"][Math.floor(Math.random() * 3)],
        skillTesting: ["Beginner", "Intermediate", "Expert"][
          Math.floor(Math.random() * 3)
        ],
        skillDomain: ["Frontend", "Backend", "Fullstack"][
          Math.floor(Math.random() * 3)
        ],
        ...doc.data(),
      })) as Member[];
      setMembers(data);
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to load members");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleChange = (e: any) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleFilterChange = (e: any) =>
    setFilters({ ...filters, [e.target.name]: e.target.value });

  // Submit Invite (FormSubmit via fetch)
  const submitInvite = async (e: any) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.address) {
      toast.error("❌ Fill all fields");
      return;
    }

    try {
      setSending(true);

      const q = query(collection(db, "invites"), where("email", "==", form.email));
      const existing = await getDocs(q);
      if (!existing.empty) {
        toast.error("❌ Invite already sent");
        setSending(false);
        return;
      }

      const inviteId =
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : Math.random().toString(36).substring(2, 10);
      const inviteLink = `http://localhost:3000/accept-invite?inviteId=${inviteId}`;

      // Save invite in Firestore
      await setDoc(doc(db, "invites", inviteId), {
        ...form,
        status: "pending",
        inviteLink,
        createdAt: serverTimestamp(),
      });

      // Send email via FormSubmit silently
      const response = await fetch("https://formsubmit.co/ajax/shivani080605@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          inviteLink,
        }),
      });

      if (!response.ok) throw new Error("Failed to send email");

      toast.success("📨 Invite sent! Check your email.");
      setForm({ name: "", email: "", address: "" });
      setOpen(false);

      fetchMembers();
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to send invite");
    } finally {
      setSending(false);
    }
  };

  const filteredMembers = members.filter((m) => {
    return (
      (filters.search
        ? m.name.toLowerCase().includes(filters.search.toLowerCase()) ||
          m.email.toLowerCase().includes(filters.search.toLowerCase())
        : true) &&
      (filters.language ? m.language === filters.language : true) &&
      (filters.location ? m.address === filters.location : true) &&
      (filters.device ? m.device === filters.device : true) &&
      (filters.skillTesting ? m.skillTesting === filters.skillTesting : true) &&
      (filters.skillDomain ? m.skillDomain === filters.skillDomain : true)
    );
  });

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-semibold flex items-center gap-2">
            📩 Invite Members
          </h1>
          <button
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg"
          >
            ➕ Invite Group
          </button>
        </div>

        <div className="flex flex-wrap gap-3 mb-6">
          <input
            type="text"
            placeholder="🔍 Search by name or email"
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            className="border rounded-lg p-2 flex-1 min-w-[200px]"
          />

          {["language", "location", "device", "skillTesting", "skillDomain"].map(
            (f) => (
              <select
                key={f}
                name={f}
                value={(filters as any)[f]}
                onChange={handleFilterChange}
                className="border rounded-lg p-2"
              >
                <option value="">{f[0].toUpperCase() + f.slice(1)}</option>
                {f === "language" && (
                  <>
                    <option value="English">English</option>
                    <option value="French">French</option>
                    <option value="German">German</option>
                  </>
                )}
                {f === "location" && (
                  <>
                    <option value="Hawaii">Hawaii</option>
                    <option value="San Jose">San Jose</option>
                    <option value="New Jersey">New Jersey</option>
                    <option value="Mumbai, India">Mumbai, India</option>
                  </>
                )}
                {f === "device" && (
                  <>
                    <option value="iPhone 14">iPhone 14</option>
                    <option value="iPhone 13">iPhone 13</option>
                    <option value="Redmi 10">Redmi 10</option>
                    <option value="Samsung S9">Samsung S9</option>
                  </>
                )}
                {f === "skillTesting" && (
                  <>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Expert">Expert</option>
                  </>
                )}
                {f === "skillDomain" && (
                  <>
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="Fullstack">Fullstack</option>
                  </>
                )}
              </select>
            )
          )}
        </div>

        {loading ? (
          <div className="p-6 text-center text-gray-500">Loading members...</div>
        ) : filteredMembers.length === 0 ? (
          <div className="p-10 text-center text-gray-500">🌀 No invited members yet</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMembers.map((m) => (
              <div key={m.id} className="bg-white rounded-lg shadow p-4 space-y-2">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-xl font-bold">
                    {m.name[0].toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold">{m.name}</div>
                    <div className="text-sm text-gray-500">✉️ {m.email}</div>
                    <div className="text-sm text-gray-500">📍 {m.address}</div>
                    <div className="text-sm text-gray-500">📱 {m.device}</div>
                    {m.inviteLink && (
                      <span className="text-sm text-gray-600">🔗 Invite sent</span>
                    )}
                  </div>
                  <div className="ml-auto text-sm bg-gray-200 px-2 py-1 rounded-full">
                    {m.status}
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div className="text-sm text-gray-600">Points</div>
                  <div className="font-semibold">{m.points}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {open && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <form
              onSubmit={submitInvite}
              className="bg-white w-full max-w-md p-6 rounded-xl space-y-4"
            >
              <h2 className="text-xl font-semibold text-center">✉️ Invite New Member</h2>
              <input
                name="name"
                placeholder="🧑‍💼 Full Name"
                value={form.name}
                onChange={handleChange}
                required
                className="input border rounded-lg p-2 w-full"
              />
              <input
                name="email"
                type="email"
                placeholder="📧 Email Address"
                value={form.email}
                onChange={handleChange}
                required
                className="input border rounded-lg p-2 w-full"
              />
              <input
                name="address"
                placeholder="📍 Address"
                value={form.address}
                onChange={handleChange}
                required
                className="input border rounded-lg p-2 w-full"
              />
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="px-4 py-2 border rounded-lg"
                  disabled={sending}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg flex items-center gap-2"
                  disabled={sending}
                >
                  {sending ? "Sending..." : "🚀 Send Invite"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}