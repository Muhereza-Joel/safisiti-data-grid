"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  BarChart3,
  QrCode,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

interface SideNavProps {
  isSidebarOpen: boolean;
  setIsSidebarOpen: (isOpen: boolean) => void;
  isMobileNavOpen: boolean;
  setIsMobileNavOpen: (isOpen: boolean) => void;
}

// Inside SideNav.tsx

const NavItem = ({ href, icon: Icon, label, isSidebarOpen }: any) => (
  <Link
    href={href}
    className={`
      group flex items-center gap-4 py-3 my-1 rounded-xl
      text-gray-600 dark:text-gray-300
      hover:bg-gray-200 dark:hover:bg-gray-700
      hover:text-gray-900 dark:hover:text-white
      transition-colors duration-200
      ${
        isSidebarOpen
          ? "px-4" // Padding when open
          : "justify-center" // Center icon when closed
      }
    `}
  >
    <Icon className="w-6 h-6" />
    <span
      className={`font-medium transition-all duration-300 ${
        isSidebarOpen ? "opacity-100" : "opacity-0 w-0 pointer-events-none" // Hide text more effectively
      }`}
    >
      {label}
    </span>
  </Link>
);

export default function SideNav({
  isSidebarOpen,
  setIsSidebarOpen,
  isMobileNavOpen,
  setIsMobileNavOpen,
}: SideNavProps) {
  const navItems = [
    { href: "/", icon: LayoutDashboard, label: "Dashboard" },
    {
      href: "/dashboard/qrcode-printer",
      icon: QrCode,
      label: "Print Qr Codes",
    },
    { href: "/dashboard/reports", icon: BarChart3, label: "Reports" },
  ];

  return (
    <>
      {isMobileNavOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsMobileNavOpen(false)}
        ></div>
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-40 flex flex-col
          bg-slate-50 dark:bg-gray-950
          border-r border-gray-200 dark:border-gray-800
          shadow-sm dark:shadow-none
          transition-all duration-300 ease-in-out
          md:relative md:translate-x-0
          ${isMobileNavOpen ? "translate-x-0" : "-translate-x-full"}
          ${isSidebarOpen ? "w-nav-open" : "w-nav-closed"}
        `}
      >
        {/* Top Logo Section */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-gray-800">
          <span
            className={`text-xl font-semibold ${!isSidebarOpen && "hidden"}`}
          >
            SafiSiti
          </span>

          {!isSidebarOpen && <span className="text-lg font-semibold">S</span>}

          <button
            onClick={() => setIsMobileNavOpen(false)}
            className="md:hidden text-gray-600 dark:text-gray-300"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavItem key={item.label} {...item} isSidebarOpen={isSidebarOpen} />
          ))}
        </nav>
      </aside>
    </>
  );
}
