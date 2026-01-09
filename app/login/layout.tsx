import { ReactNode } from "react";
import LoginLayout from "@/components/LoginLayout";

export default function LoginPageLayout({ children }: { children: ReactNode }) {
  return <LoginLayout>{children}</LoginLayout>;
}
