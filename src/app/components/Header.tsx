import {
  Sun,
  Moon,
  Menu,
  ChevronLeft,
  ChevronRight,
  LogOut, // Import LogOut icon
} from "lucide-react";
import { useTheme } from "@/app/context/ThemeContext";
import { useAuth } from "@/app/context/AuthContext"; // Import useAuth

interface HeaderProps {
  toggleSidebar: () => void;
  toggleMobileNav: () => void;
  isSidebarOpen: boolean;
}

export default function Header({
  toggleSidebar,
  toggleMobileNav,
  isSidebarOpen,
}: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const { logout, user } = useAuth(); // Get logout function and user

  return (
    <header className="flex-shrink-0 h-16 bg-slate-50 dark:bg-gray-900 flex items-center justify-between px-6 z-20">
      {/* ... (Left side with toggles remains the same) ... */}

      {/* Right-side Icons */}
      <div className="flex items-center space-x-4">
        <span className="text-sm hidden sm:block">Welcome, {user?.name}</span>

        {/* Theme Toggle Button */}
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

        {/* --- LOGOUT BUTTON START --- */}
        <button
          onClick={logout}
          title="Logout"
          className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          <LogOut className="w-6 h-6" />
        </button>
        {/* --- LOGOUT BUTTON END --- */}
      </div>
    </header>
  );
}
