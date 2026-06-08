"use client";

import { useTheme } from "./ThemeProvider";
import { useEffect, useState } from "react";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className={`w-16 h-8 ${className}`} />;

  const isDark = theme === "dark";

  const glow = isDark
    ? { color: "rgba(124,58,237,0.55)", inset: "rgba(255,255,255,0.08)" }
    : { color: "rgba(245,158,11,0.5)", inset: "rgba(255,255,255,0.6)" };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      title="Toggle theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={`w-16 h-8 rounded-full p-1 flex items-center shrink-0 transition-colors duration-500 ${className}`}
      style={
        {
          background: isDark ? "rgba(124,58,237,0.16)" : "rgba(251,191,36,0.18)",
          border: `1px solid ${isDark ? "rgba(167,139,250,0.4)" : "rgba(245,158,11,0.45)"}`,
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          "--glow-color": glow.color,
          "--glow-inset": glow.inset,
          animation: "neon-pulse 2.6s ease-in-out infinite",
        } as React.CSSProperties
      }
    >
      {/* Sliding thumb — glows, glides and spins the active icon into place */}
      <span
        className="relative z-10 w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-500"
        style={{
          transform: isDark ? "translateX(32px) rotate(0deg)" : "translateX(0) rotate(0deg)",
          transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
          background: isDark
            ? "linear-gradient(135deg, #ddd6fe, #7c3aed)"
            : "linear-gradient(135deg, #fef3c7, #f59e0b)",
          boxShadow: isDark
            ? "0 0 14px rgba(167,139,250,0.9), 0 2px 6px rgba(0,0,0,0.3)"
            : "0 0 14px rgba(251,191,36,0.9), 0 2px 6px rgba(0,0,0,0.15)",
        }}
      >
        {/* Moon — fades & rotates in for dark mode */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="absolute w-3.5 h-3.5 text-violet-900 transition-all duration-500 ease-out"
          style={{
            opacity: isDark ? 1 : 0,
            transform: isDark ? "rotate(0deg) scale(1)" : "rotate(-130deg) scale(0.4)",
          }}
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path fillRule="evenodd" d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z" clipRule="evenodd" />
        </svg>
        {/* Sun — fades & rotates in for light mode */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="absolute w-3.5 h-3.5 text-amber-700 transition-all duration-500 ease-out"
          style={{
            opacity: isDark ? 0 : 1,
            transform: isDark ? "rotate(130deg) scale(0.4)" : "rotate(0deg) scale(1)",
          }}
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.166 17.834a.75.75 0 00-1.06 1.06l1.59 1.591a.75.75 0 101.061-1.06l-1.59-1.591zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.166 6.106a.75.75 0 001.06 1.06l1.59-1.59a.75.75 0 00-1.06-1.061L6.166 6.106z" />
        </svg>
      </span>
    </button>
  );
}
