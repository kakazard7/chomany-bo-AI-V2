"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { animate, stagger, utils } from "animejs";
import { Logo } from "@/app/components/Logo";
import { useTheme } from "@/components/ThemeProvider";
import ThemeToggle from "@/components/ThemeToggle";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);
  const orb3Ref = useRef<HTMLDivElement>(null);
  const orb4Ref = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLFormElement>(null);

  // Animated background — each orb drifts to a fresh random spot forever.
  useEffect(() => {
    const orbs = [orb1Ref.current, orb2Ref.current, orb3Ref.current, orb4Ref.current];

    const drifts = orbs.map((orb, i) => {
      if (!orb) return null;
      return animate(orb, {
        // Animatable properties — re-rolled on every loop in onLoop below
        translateX: () => utils.random(-70, 70),
        translateY: () => utils.random(-55, 55),
        scale: () => utils.random(96, 112) / 100,
        // Tween parameters
        duration: () => utils.random(9000, 16000),
        delay: stagger(400, { start: i * 250 }),
        ease: "inOutSine",
        // Playback settings
        loop: true,
        alternate: true,
        autoplay: true,
        // Animation callbacks — pick a brand new random target each cycle
        // so the drift never repeats the same path.
        onLoop: (self) => self.refresh(),
      });
    });

    return () => drifts.forEach((d) => d?.pause());
  }, []);

  // Entrance animation — headline and glass card glide/fade into place.
  useEffect(() => {
    const targets = [headerRef.current, cardRef.current].filter(
      (el): el is HTMLDivElement | HTMLFormElement => el !== null
    );
    if (targets.length === 0) return;

    animate(targets, {
      // Animatable properties
      opacity: [0, 1],
      translateY: [28, 0],
      scale: [0.96, 1],
      // Tween parameters
      duration: 700,
      delay: stagger(120),
      ease: "outExpo",
      // Playback settings
      autoplay: true,
    });
  }, []);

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
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result?.error) {
      setError("Invalid email or password");
      setLoading(false);

      // Shake the card to signal a failed login attempt
      if (cardRef.current) {
        animate(cardRef.current, {
          // Animatable properties — keyframe list of x offsets
          translateX: [0, -10, 10, -8, 8, -4, 4, 0],
          // Tween parameters
          duration: 550,
          ease: "inOutSine",
          // Playback settings
          autoplay: true,
        });
      }
    } else {
      // Play a quick "success" exit animation, then hand off to the router
      // once it actually finishes — the navigation lives in the callback.
      if (cardRef.current) {
        animate(cardRef.current, {
          // Animatable properties
          scale: [1, 1.03, 1],
          opacity: [1, 0],
          translateY: [0, -16],
          // Tween parameters
          duration: 450,
          ease: "inOutQuad",
          // Playback settings
          autoplay: true,
          // Animation callbacks
          onComplete: () => {
            router.push("/");
            router.refresh();
          },
        });
      } else {
        router.push("/");
        router.refresh();
      }
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden transition-colors duration-300"
      style={{ background: th.bg }}
    >
      {/* Theme toggle */}
      <ThemeToggle className="absolute top-4 right-4 z-20" />

      {/* Orb — violet, top-left (driven by anime.js, see useEffect above) */}
      <div
        ref={orb1Ref}
        className="absolute pointer-events-none rounded-full transition-colors duration-300"
        style={{
          width: 700, height: 700, top: -200, left: -200,
          background: `radial-gradient(circle, ${th.orb1} 0%, transparent 65%)`,
          filter: "blur(40px)",
        }}
      />
      {/* Orb — cyan, bottom-right */}
      <div
        ref={orb2Ref}
        className="absolute pointer-events-none rounded-full transition-colors duration-300"
        style={{
          width: 600, height: 600, bottom: -150, right: -150,
          background: `radial-gradient(circle, ${th.orb2} 0%, transparent 65%)`,
          filter: "blur(40px)",
        }}
      />
      {/* Orb — indigo, top-right */}
      <div
        ref={orb3Ref}
        className="absolute pointer-events-none rounded-full transition-colors duration-300"
        style={{
          width: 350, height: 350, top: "10%", right: "8%",
          background: `radial-gradient(circle, ${th.orb3} 0%, transparent 65%)`,
          filter: "blur(30px)",
        }}
      />
      {/* Orb — pink, bottom-left */}
      <div
        ref={orb4Ref}
        className="absolute pointer-events-none rounded-full transition-colors duration-300"
        style={{
          width: 280, height: 280, bottom: "15%", left: "8%",
          background: `radial-gradient(circle, ${th.orb4} 0%, transparent 65%)`,
          filter: "blur(25px)",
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
        {/* Logo + headline */}
        <div ref={headerRef} className="text-center mb-8" style={{ opacity: 0 }}>
          <div className="flex justify-center mb-5">
            <Logo size={68} />
          </div>
          <h1 className="gradient-title text-3xl font-bold tracking-tight mb-1">
            WELCOME
          </h1>
          <p className="text-sm" style={{ color: th.subtitle }}>
            Sign in to Chomany-Bot AI
          </p>
        </div>

        {/* Glass card */}
        <form
          ref={cardRef}
          onSubmit={handleSubmit}
          className="rounded-3xl p-7 flex flex-col gap-4 relative"
          style={{
            background: th.cardBg,
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: `1px solid ${th.cardBorder}`,
            boxShadow: th.cardShadow,
            opacity: 0,
          }}
        >
          {/* Top shine line */}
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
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
                  Signing in…
                </>
              ) : "Sign in"}
            </span>
          </button>
        </form>

        <p className="text-center text-sm mt-5" style={{ color: th.footerText }}>
          No account?{" "}
          <Link
            href="/signup"
            className="font-medium transition-colors hover:opacity-80"
            style={{ color: th.linkColor }}
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
