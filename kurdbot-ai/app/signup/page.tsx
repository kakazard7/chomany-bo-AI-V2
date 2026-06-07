"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { Logo } from "@/app/components/Logo";
import { useTheme } from "@/components/ThemeProvider";

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  const th = {
    bg: isDark ? "#060612" : "#f7f4ff",
    orb1: isDark ? "rgba(124,58,237,0.22)" : "rgba(124,58,237,0.12)",
    orb2: isDark ? "rgba(14,165,233,0.18)" : "rgba(14,165,233,0.1)",
    orb3: isDark ? "rgba(79,70,229,0.2)" : "rgba(79,70,229,0.12)",
    orb4: isDark ? "rgba(236,72,153,0.14)" : "rgba(236,72,153,0.08)",
    gridLine: isDark ? "rgba(255,255,255,0.018)" : "rgba(0,0,0,0.025)",
    cardBg: isDark ? "rgba(255,255,255,0.035)" : "rgba(255,255,255,0.8)",
    cardBorder: isDark ? "rgba(255,255,255,0.075)" : "rgba(124,58,237,0.15)",
    cardShadow: isDark
      ? "0 0 0 1px rgba(124,58,237,0.12), 0 30px 60px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.06)"
      : "0 0 0 1px rgba(124,58,237,0.06), 0 20px 50px rgba(124,58,237,0.1), inset 0 1px 0 rgba(255,255,255,1)",
    shineLine: isDark
      ? "linear-gradient(90deg, transparent, rgba(255,255,255,0.14), transparent)"
      : "linear-gradient(90deg, transparent, rgba(124,58,237,0.2), transparent)",
    titleGradient: isDark
      ? "linear-gradient(135deg, #ffffff 20%, #c4b5fd 70%, #818cf8)"
      : "linear-gradient(135deg, #1e1b4b 20%, #4f46e5 70%, #7c3aed)",
    subtitle: isDark ? "rgba(255,255,255,0.38)" : "rgba(0,0,0,0.45)",
    label: isDark ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.5)",
    inputBg: isDark ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.9)",
    inputBorder: isDark ? "rgba(255,255,255,0.08)" : "rgba(124,58,237,0.18)",
    inputColor: isDark ? "white" : "#1e1b4b",
    inputFocusBg: isDark ? "rgba(124,58,237,0.06)" : "white",
    inputFocusBorder: "rgba(124,58,237,0.55)",
    inputFocusShadow: isDark
      ? "0 0 0 3px rgba(124,58,237,0.12), 0 0 20px rgba(124,58,237,0.06)"
      : "0 0 0 3px rgba(124,58,237,0.1)",
    errorBg: isDark ? "rgba(239,68,68,0.08)" : "rgba(239,68,68,0.06)",
    errorBorder: isDark ? "rgba(239,68,68,0.22)" : "rgba(239,68,68,0.3)",
    errorText: isDark ? "#fca5a5" : "#dc2626",
    footerText: isDark ? "rgba(255,255,255,0.28)" : "rgba(0,0,0,0.4)",
    linkColor: isDark ? "#a78bfa" : "#7c3aed",
    toggleBg: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)",
    toggleBorder: isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.1)",
    toggleColor: isDark ? "rgba(255,255,255,0.7)" : "rgba(0,0,0,0.6)",
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error ?? "Something went wrong");
      setLoading(false);
    } else {
      await signIn("credentials", { email, password, redirect: false });
      router.push("/");
      router.refresh();
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden transition-colors duration-300"
      style={{ background: th.bg }}
    >
      {/* Theme toggle */}
      <button
        onClick={() => setTheme(isDark ? "light" : "dark")}
        className="absolute top-4 right-4 z-20 w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
        style={{
          background: th.toggleBg,
          border: `1px solid ${th.toggleBorder}`,
          color: th.toggleColor,
        }}
        title="Toggle theme"
      >
        {isDark ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.166 17.834a.75.75 0 00-1.06 1.06l1.59 1.591a.75.75 0 101.061-1.06l-1.59-1.591zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.166 6.106a.75.75 0 001.06 1.06l1.59-1.59a.75.75 0 00-1.06-1.061L6.166 6.106z" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path fillRule="evenodd" d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z" clipRule="evenodd" />
          </svg>
        )}
      </button>

      {/* Orb — violet, top-left */}
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          width: 700, height: 700, top: -200, left: -200,
          background: `radial-gradient(circle, ${th.orb1} 0%, transparent 65%)`,
          filter: "blur(40px)",
          animation: "float 8s ease-in-out infinite",
        }}
      />
      {/* Orb — cyan, bottom-right */}
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          width: 600, height: 600, bottom: -150, right: -150,
          background: `radial-gradient(circle, ${th.orb2} 0%, transparent 65%)`,
          filter: "blur(40px)",
          animation: "float 10s ease-in-out infinite reverse",
        }}
      />
      {/* Orb — indigo, top-right */}
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          width: 350, height: 350, top: "10%", right: "8%",
          background: `radial-gradient(circle, ${th.orb3} 0%, transparent 65%)`,
          filter: "blur(30px)",
          animation: "float 12s ease-in-out -4s infinite",
        }}
      />
      {/* Orb — pink, bottom-left */}
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          width: 280, height: 280, bottom: "15%", left: "8%",
          background: `radial-gradient(circle, ${th.orb4} 0%, transparent 65%)`,
          filter: "blur(25px)",
          animation: "float 9s ease-in-out -2s infinite",
        }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(${th.gridLine} 1px, transparent 1px), linear-gradient(90deg, ${th.gridLine} 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />

      <div className="w-full max-w-sm relative z-10">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-5">
            <Logo size={68} />
          </div>
          <h1 className="gradient-title text-3xl font-bold tracking-tight mb-1">
            Create an account
          </h1>
          <p className="text-sm" style={{ color: th.subtitle }}>
            Join Chomany-Bot AI
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl p-7 flex flex-col gap-4 relative"
          style={{
            background: th.cardBg,
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: `1px solid ${th.cardBorder}`,
            boxShadow: th.cardShadow,
          }}
        >
          <div
            className="absolute top-0 left-10 right-10 h-px"
            style={{ background: th.shineLine }}
          />

          {error && (
            <div
              className="text-sm px-4 py-3 rounded-xl"
              style={{
                background: th.errorBg,
                border: `1px solid ${th.errorBorder}`,
                color: th.errorText,
              }}
            >
              {error}
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-widest" style={{ color: th.label }}>
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="auth-input w-full rounded-xl px-4 py-3 text-sm outline-none transition-all duration-200"
              style={{ background: th.inputBg, border: `1px solid ${th.inputBorder}`, color: th.inputColor }}
              onFocus={(e) => {
                e.target.style.border = `1px solid ${th.inputFocusBorder}`;
                e.target.style.boxShadow = th.inputFocusShadow;
                e.target.style.background = th.inputFocusBg;
              }}
              onBlur={(e) => {
                e.target.style.border = `1px solid ${th.inputBorder}`;
                e.target.style.boxShadow = "none";
                e.target.style.background = th.inputBg;
              }}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-widest" style={{ color: th.label }}>
              Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min. 6 characters"
              className="auth-input w-full rounded-xl px-4 py-3 text-sm outline-none transition-all duration-200"
              style={{ background: th.inputBg, border: `1px solid ${th.inputBorder}`, color: th.inputColor }}
              onFocus={(e) => {
                e.target.style.border = `1px solid ${th.inputFocusBorder}`;
                e.target.style.boxShadow = th.inputFocusShadow;
                e.target.style.background = th.inputFocusBg;
              }}
              onBlur={(e) => {
                e.target.style.border = `1px solid ${th.inputBorder}`;
                e.target.style.boxShadow = "none";
                e.target.style.background = th.inputBg;
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="group relative w-full overflow-hidden rounded-xl py-3 text-sm font-semibold text-white mt-1 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              background: "linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)",
              boxShadow: "0 0 20px rgba(124,58,237,0.4), 0 4px 15px rgba(0,0,0,0.2)",
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.currentTarget.style.boxShadow = "0 0 35px rgba(124,58,237,0.65), 0 4px 20px rgba(0,0,0,0.25)";
                e.currentTarget.style.transform = "translateY(-1px)";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "0 0 20px rgba(124,58,237,0.4), 0 4px 15px rgba(0,0,0,0.2)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 -skew-x-12 bg-white/10" />
            <span className="relative z-10 flex items-center justify-center gap-2">
              {loading ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Creating account…
                </>
              ) : "Create account"}
            </span>
          </button>
        </form>

        <p className="text-center text-sm mt-5" style={{ color: th.footerText }}>
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium transition-colors hover:opacity-80"
            style={{ color: th.linkColor }}
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
