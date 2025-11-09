"use client";

import { useState, useEffect, FormEvent } from "react";
import { useAuth } from "@/app/context/AuthContext";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { user, login } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) router.push("/");
  }, [user, router]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await login({ email, password });
    } catch {
      setError("Invalid email or password.");
    }
  };

  return (
    <div
      className="
      min-h-screen flex items-center justify-center px-6
      bg-gradient-to-b from-white to-blue-100
      dark:from-gray-950 dark:via-gray-900 dark:to-gray-800
      text-gray-900 dark:text-gray-100
      transition-colors duration-700
    "
    >
      <div
        className="
        w-full max-w-md
        p-10 rounded-2xl
        backdrop-blur-xl
        bg-white/60 dark:bg-gray-800/50
        border border-white/40 dark:border-gray-700/50
        shadow-xl
        transition-all
      "
      >
        <h2 className="text-3xl font-extrabold text-center mb-2">
          Welcome Back
        </h2>
        <h4 className="font-normal text-center mb-6">Login to Data Grid</h4>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="text-left">
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="
                w-full p-3 rounded-xl
                bg-white/70 dark:bg-gray-900/40
                border border-gray-300 dark:border-gray-700
                focus:border-blue-500 dark:focus:border-blue-400
                focus:ring-2 focus:ring-blue-300 dark:focus:ring-blue-800
                outline-none transition
              "
            />
          </div>

          <div className="text-left">
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="
                w-full p-3 rounded-xl
                bg-white/70 dark:bg-gray-900/40
                border border-gray-300 dark:border-gray-700
                focus:border-blue-500 dark:focus:border-blue-400
                focus:ring-2 focus:ring-blue-300 dark:focus:ring-blue-800
                outline-none transition
              "
            />
          </div>

          {error && (
            <p className="text-sm text-center text-red-500 font-medium">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="
              w-full py-3 rounded-xl
              bg-blue-600 hover:bg-blue-700
              text-white font-semibold
              shadow-md hover:shadow-lg
              transition-all duration-200
            "
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
