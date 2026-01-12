"use client";

export default function InviteSentPage() {
  return (
    <div className="flex flex-col justify-center items-center h-screen text-center">
      <h1 className="text-3xl font-bold text-green-600">🎉 Invite Sent!</h1>
      <p className="mt-2 text-lg">
        The invite email has been sent successfully.
      </p>
      <p className="mt-4 text-gray-500">
        Users will receive it shortly. 🚀
      </p>
    </div>
  );
}
