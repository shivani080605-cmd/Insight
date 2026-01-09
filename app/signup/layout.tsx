"use client";

export default function SignupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-gradient-to-br from-yellow-50 to-orange-50 p-6">
      {children}
    </div>
  );
}
