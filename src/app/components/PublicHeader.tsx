"use client";

import { useState } from "react";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useTheme } from "@/app/context/ThemeContext";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "../context/AuthContext";

export default function PublicHeader() {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const { token, loading } = useAuth(); // ✅ now include loading
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isLoginPage = pathname === "/auth/login";

  // ✅ Prevent flicker while checking auth
  if (loading) return null;

  // ✅ Hide header completely if logged in
  if (token) return null;

  const navItems = [
    { label: "Docs", href: "/docs" },
    { label: "Help Center", href: "/help" },
  ];

  const navLinkStyle =
    "text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors";

  return (
    <>
      <header
        className="
          fixed top-0 left-0 w-full h-16
          bg-slate-50/95 dark:bg-gray-900/95 backdrop-blur-sm
          flex items-center justify-between
          px-6 z-50
          border-b border-gray-200 dark:border-gray-700
        "
      >
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 sm:hidden text-gray-700 dark:text-gray-300"
          >
            <Menu className="w-6 h-6" />
          </button>

          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/assets/images/icon.png"
              alt="SafiSiti Logo"
              width={45}
              height={45}
            />
            <span className="text-lg font-semibold text-gray-800 dark:text-gray-200">
              SafiSiti
            </span>
          </Link>

          <nav className="hidden sm:flex items-center space-x-6 ml-4">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href} className={navLinkStyle}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center space-x-2 sm:space-x-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            {theme === "light" ? (
              <Moon className="w-6 h-6" />
            ) : (
              <Sun className="w-6 h-6" />
            )}
          </button>

          {!isLoginPage && (
            <>
              <Link
                href="/auth/login"
                className={`px-4 py-2 rounded-lg ${navLinkStyle}`}
              >
                Login
              </Link>
              <Link
                href="/docs"
                className="
                  px-4 py-2 rounded-lg
                  bg-blue-600 hover:bg-blue-700
                  text-white font-medium transition text-sm
                "
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </header>
    </>
  );
}
