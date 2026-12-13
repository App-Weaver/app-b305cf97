"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Bot, Lock, Mail, User } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { loadActiveGame } from "@/lib/active-game-storage";
import { playTapPop } from "@/lib/sound-engine";

export default function AuthPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [authConfigured, setAuthConfigured] = useState<boolean | null>(null);
  const [hasSavedGame, setHasSavedGame] = useState(false);

  useEffect(() => {
    setHasSavedGame(Boolean(loadActiveGame()));
    fetch("/api/config-status")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setAuthConfigured(Boolean(data.authConfigured));
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    playTapPop(1);

    try {
      if (mode === "signup") {
        const res = await authClient.signUp.email({
          email: email.trim(),
          password,
          name: name.trim() || email.split("@")[0],
        });
        if (res?.error) {
          setError(res.error.message || "Could not create account.");
          setLoading(false);
          return;
        }
      } else {
        const res = await authClient.signIn.email({
          email: email.trim(),
          password,
        });
        if (res?.error) {
          setError(res.error.message || "Invalid email or password.");
          setLoading(false);
          return;
        }
      }
      // Use full page navigation so freshly set Neon Auth session cookies
      // are sent immediately to the Server Component without stale router cache.
      window.location.assign("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed.");
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    setGoogleLoading(true);
    playTapPop(2);

    try {
      const callbackURL = `${window.location.origin}/`;
      const res = await authClient.signIn.social({
        provider: "google",
        callbackURL,
      });
      if (res?.error) {
        setError(res.error.message || "Google sign-in failed.");
        setGoogleLoading(false);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Google sign-in failed.");
      setGoogleLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-between px-4 py-6">
      <div>
        <Link
          href="/"
          className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border border-[#1C1528]/10 bg-white px-3 py-2 text-xs font-bold text-[#1C1528] shadow-xs"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Game</span>
        </Link>

        <div className="mt-6 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FF5A36] text-white shadow-md shadow-[#FF5A36]/30">
            <Bot className="h-8 w-8" />
          </div>
          <h1 className="font-display text-2xl font-bold text-[#1C1528]">
            {mode === "signin" ? "Welcome Back!" : "Join Jibber Jabble"}
          </h1>
          <p className="mt-1 text-sm text-[#645876]">
            Sign in to unlock AI clues &amp; guessing and sync your stats across devices.
          </p>
          {hasSavedGame && (
            <div className="mt-2.5 inline-flex items-center rounded-full bg-[#0EA5A0]/12 px-3 py-1 text-[11px] font-bold text-[#0EA5A0]">
              Active game saved — you&apos;ll resume right where you left off
            </div>
          )}
        </div>

        {authConfigured === false && (
          <div className="mt-4 rounded-2xl border border-[#FFB800]/50 bg-[#FFF4D6] p-3.5 text-xs font-semibold text-[#92400E]">
            Neon Auth environment variables (<code className="font-mono">NEON_AUTH_BASE_URL</code>{" "}
            and <code className="font-mono">NEON_AUTH_COOKIE_SECRET</code>) are not configured yet.
            Add them in your Vercel / environment Variables to enable sign-in.
          </div>
        )}

        <div className="mt-5 rounded-3xl border border-[#1C1528]/10 bg-white p-5 shadow-sm">
          {/* Mode Tabs */}
          <div className="mb-4 grid grid-cols-2 gap-1.5 rounded-2xl bg-[#FFF8F0] p-1">
            <button
              type="button"
              onClick={() => {
                setMode("signin");
                setError(null);
              }}
              className={`min-h-[40px] rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                mode === "signin" ? "bg-white text-[#1C1528] shadow-xs" : "text-[#645876]"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("signup");
                setError(null);
              }}
              className={`min-h-[40px] rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                mode === "signup" ? "bg-white text-[#1C1528] shadow-xs" : "text-[#645876]"
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Continue with Google */}
          <button
            type="button"
            disabled={googleLoading || authConfigured === false}
            onClick={handleGoogleSignIn}
            className="btn-tactile flex w-full min-h-[48px] items-center justify-center gap-2.5 rounded-2xl border-2 border-[#1C1528]/12 bg-white px-4 py-2.5 text-sm font-bold text-[#1C1528] shadow-xs disabled:opacity-50 cursor-pointer"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
              />
              <path
                fill="#34A853"
                d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z"
              />
              <path
                fill="#EA4335"
                d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
              />
            </svg>
            <span>{googleLoading ? "Connecting..." : "Continue with Google"}</span>
          </button>

          <div className="my-4 flex items-center gap-3 text-[11px] font-bold uppercase tracking-wider text-[#645876]/60">
            <div className="h-px flex-1 bg-[#1C1528]/10" />
            <span>or email</span>
            <div className="h-px flex-1 bg-[#1C1528]/10" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === "signup" && (
              <div className="relative">
                <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#645876]" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Display name"
                  required
                  className="min-h-[48px] w-full rounded-2xl border-2 border-[#1C1528]/12 bg-[#FFF8F0] pl-10 pr-4 text-sm font-semibold text-[#1C1528] focus:border-[#FF5A36] focus:outline-none"
                />
              </div>
            )}

            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#645876]" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                required
                className="min-h-[48px] w-full rounded-2xl border-2 border-[#1C1528]/12 bg-[#FFF8F0] pl-10 pr-4 text-sm font-semibold text-[#1C1528] focus:border-[#FF5A36] focus:outline-none"
              />
            </div>

            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#645876]" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password (8+ characters)"
                minLength={8}
                required
                className="min-h-[48px] w-full rounded-2xl border-2 border-[#1C1528]/12 bg-[#FFF8F0] pl-10 pr-4 text-sm font-semibold text-[#1C1528] focus:border-[#FF5A36] focus:outline-none"
              />
            </div>

            {error && (
              <p className="rounded-xl bg-[#FFF1F2] px-3 py-2 text-xs font-bold text-[#BE123C]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || authConfigured === false}
              className="btn-tactile w-full min-h-[52px] rounded-2xl bg-[#FF5A36] px-5 py-3 font-display text-base font-bold text-white shadow-md shadow-[#FF5A36]/30 disabled:opacity-50 cursor-pointer"
            >
              {loading
                ? "Please wait..."
                : mode === "signin"
                ? "Sign In"
                : "Create Account"}
            </button>
          </form>
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-[#645876]">
        You can always play Jibber Jabble without signing in — accounts just unlock cloud sync!
      </p>
    </div>
  );
}
