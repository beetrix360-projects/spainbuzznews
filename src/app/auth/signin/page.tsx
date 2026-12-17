"use client";

import { Suspense, useState, type FormEvent } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Lock } from "lucide-react";

function SignInForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
      callbackUrl,
    });

    setLoading(false);

    if (res?.error) {
      setError("Invalid email or password.");
      return;
    }

    router.push(callbackUrl);
    router.refresh();
  };

  return (
    <div className="min-h-screen w-full bg-[#060608] text-white flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-[#1f2024] bg-[#0b0b0d] p-7 space-y-6">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#009eed] text-white font-bold">
            <Lock className="h-5 w-5" />
          </span>
          <div>
            <h1 className="!m-0 !text-xl !font-bold !text-white">SpainBuzzToday CMS</h1>
            <p className="text-xs text-zinc-400 mt-0.5">Sign in to access the editorial dashboard</p>
          </div>
        </div>

        {error && (
          <div className="rounded-lg border border-red-900/60 bg-red-950/50 px-3.5 py-2.5 text-xs text-red-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@spainbuzztoday.com"
              required
              autoComplete="email"
              className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#009eed] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              autoComplete="current-password"
              className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#009eed] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#009eed] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0086c9] transition-colors disabled:opacity-60 cursor-pointer"
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <div className="pt-2 border-t border-[#1f2024] flex items-center justify-between text-xs text-zinc-400">
          <Link href="/" className="hover:text-white">
            ← Back to public portal
          </Link>
          <Link href="/auth/signup" className="font-semibold text-[#009eed] hover:text-white">
            Crear cuenta
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function SignInPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#060608]" />}>
      <SignInForm />
    </Suspense>
  );
}
