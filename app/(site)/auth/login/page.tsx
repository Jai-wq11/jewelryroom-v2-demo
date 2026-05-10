"use client";

import Link from "next/link";
import { useState } from "react";
import { Lock, Mail, Eye, EyeOff } from "lucide-react";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { V2Badge } from "@/components/v2/Badge";
import { useApp } from "@/components/AppProvider";

export default function LoginPage() {
  const { pushToast } = useApp();
  const [email, setEmail] = useState("eleanora@example.com");
  const [pwd, setPwd] = useState("••••••••");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);

  return (
    <div className="mx-auto grid max-w-screen-xl grid-cols-1 gap-12 px-6 py-16 lg:grid-cols-2">
      <div>
        <h1 className="font-serif text-4xl text-onyx">Welcome back.</h1>
        <p className="mt-3 max-w-sm text-sm text-stone-600">
          Sign in to bid, manage your watchlist, and track your wins.
        </p>
        <div className="mt-8 space-y-3 text-sm text-stone-600">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-gold/15 text-gold">✓</span>
            Bid live with sub-second WebSocket updates
          </div>
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-gold/15 text-gold">✓</span>
            Set max auto-bids — we bid on your behalf
          </div>
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-gold/15 text-gold">✓</span>
            Earn store points on every win
          </div>
        </div>
      </div>

      <form
        onSubmit={(e) => { e.preventDefault(); pushToast({ title: "Signed in (demo)", body: "Redirecting to your account…", tone: "success" }); }}
        className="card p-8"
      >
        <h2 className="mb-1 font-serif text-2xl text-onyx">Sign in</h2>
        <p className="mb-6 text-xs text-stone-500">
          Passwords are now hashed with argon2id <V2Badge tone="improved" label="bcrypt → argon2" />
          <FunctionMark id="F4.1" className="ml-2" />
        </p>

        <div className="mb-4">
          <label className="label">Email</label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
            <input
              type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              className="input pl-9" placeholder="you@example.com"
            />
          </div>
        </div>

        <div className="mb-3">
          <label className="label">Password</label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
            <input
              type={show ? "text" : "password"} value={pwd} onChange={(e) => setPwd(e.target.value)}
              className="input pl-9 pr-10" placeholder="••••••••"
            />
            <button type="button" onClick={() => setShow(!show)} className="absolute right-2 top-2 rounded-sm p-1 text-stone-400 hover:text-onyx">
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="mb-5 flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 text-stone-600">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="accent-gold" />
            Remember me
            <FunctionMark id="F4.3" />
          </label>
          <Link href="/auth/login?reset=1" className="text-stone-600 hover:text-onyx">
            Forgot password?
          </Link>
        </div>

        <button type="submit" className="btn btn-primary w-full">
          Sign in <FunctionMark id="F4.2" className="ml-2" />
        </button>

        <div className="my-6 flex items-center gap-3 text-xs text-stone-400">
          <span className="h-px flex-1 bg-stone-200" /> or continue with <span className="h-px flex-1 bg-stone-200" />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button type="button" onClick={() => pushToast({ title: "Google sign-in (demo)", tone: "success" })} className="btn btn-outline">
            <span className="font-bold">G</span> Google
          </button>
          <button type="button" onClick={() => pushToast({ title: "Facebook sign-in (demo)", tone: "success" })} className="btn btn-outline">
            <span className="font-bold">f</span> Facebook
          </button>
        </div>
        <p className="mt-2 text-center text-[11px] text-stone-500">
          Social login is new in v2 <FunctionMark id="F4.7" />
        </p>

        <p className="mt-6 text-center text-sm text-stone-500">
          Don&apos;t have an account?{" "}
          <Link href="/auth/register" className="text-onyx underline-offset-4 hover:underline">
            Create one
          </Link>
        </p>
      </form>
    </div>
  );
}
