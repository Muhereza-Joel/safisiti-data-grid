"use client";

import PublicHeader from "./PublicHeader";

export default function GuestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen  bg-slate-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <PublicHeader />
      <main>{children}</main>
    </div>
  );
}
