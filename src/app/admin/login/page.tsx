"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // If already logged in, redirect to dashboard
    if (localStorage.getItem("faces_admin_logged_in") === "true") {
      router.replace("/admin/dashboard");
    }
  }, [router]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulate network delay
    setTimeout(() => {
      if (username === "admin" && password === "faces2026") {
        localStorage.setItem("faces_admin_logged_in", "true");
        router.replace("/admin/dashboard");
      } else {
        setError("Invalid username or password. Please try again.");
        setLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#120514] via-[#1E0923] to-[#2E1035] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#D4AF37]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[#3F1B44]/20 blur-3xl pointer-events-none" />

      {/* Main card */}
      <div className="relative w-full max-w-md backdrop-blur-xl bg-white/[0.03] border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl z-10">
        
        {/* Logo/Brand Title */}
        <div className="text-center mb-8">
          <Link href="/" className="font-serif text-3xl tracking-widest text-white hover:text-[#D4AF37] transition-colors duration-300">
            FACES
          </Link>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mt-2">
            Administration Portal
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-200 text-xs text-center animate-fade-in">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          {/* Username Input */}
          <div className="space-y-2">
            <label className="block text-[10px] uppercase font-bold tracking-widest text-white/60">
              Username
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37]/50 focus:bg-white/[0.08] transition-all duration-300 text-sm"
              placeholder="Enter admin username"
            />
          </div>

          {/* Password Input */}
          <div className="space-y-2">
            <label className="block text-[10px] uppercase font-bold tracking-widest text-white/60">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37]/50 focus:bg-white/[0.08] transition-all duration-300 text-sm pr-12"
                placeholder="Enter password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/80 transition-colors text-xs cursor-pointer"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl font-semibold text-xs uppercase tracking-widest text-[#2E1035] bg-white hover:bg-[#D4AF37] hover:text-[#2E1035] hover:shadow-glow transition-all duration-300 cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2 mt-4 font-bold"
          >
            {loading ? (
              <span className="animate-spin rounded-full h-4 w-4 border-2 border-[#2E1035] border-t-transparent"></span>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        {/* Credentials Box */}
        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-[10px] text-white/40 uppercase tracking-wider mb-2">
            Use credentials below to sign in:
          </p>
          <div className="inline-block bg-white/[0.02] border border-white/5 rounded-xl px-4 py-2 text-left">
            <div className="text-xs text-white/60">
              <span className="font-semibold text-[#D4AF37]">User:</span> admin
            </div>
            <div className="text-xs text-white/60">
              <span className="font-semibold text-[#D4AF37]">Pass:</span> faces2026
            </div>
          </div>
        </div>

        {/* Return to website */}
        <div className="text-center mt-6">
          <Link href="/" className="text-xs text-white/30 hover:text-white/60 transition-colors">
            ← Return to Storefront
          </Link>
        </div>

      </div>
    </div>
  );
}
