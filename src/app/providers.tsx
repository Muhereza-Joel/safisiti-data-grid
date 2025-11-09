"use client";

import { AuthProvider } from "@/app/context/AuthContext";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { useEffect } from "react";

// Component to apply the theme to the <html> tag
function ApplyTheme() {
  const { theme } = useTheme();
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);
  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        {children}
        <ApplyTheme />
      </AuthProvider>
    </ThemeProvider>
  );
}
