import AppLayout from "@/app/components/AppLayout";
import { Providers } from "../providers";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppLayout>{children}</AppLayout>;
}
