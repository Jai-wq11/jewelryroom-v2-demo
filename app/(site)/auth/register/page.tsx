"use client";

import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { useApp } from "@/components/AppProvider";

function strength(p: string) {
  let s = 0;
  if (p.length >= 8) s++;
  if (/[A-Z]/.test(p)) s++;
  if (/[0-9]/.test(p)) s++;
  if (/[^A-Za-z0-9]/.test(p)) s++;
  return s;
}

export default function RegisterPage() {
  const { pushToast } = useApp();
  const [pwd, setPwd] = useState("");
  const [done, setDone] = useState(false);
  const s = strength(pwd);
  const labels = ["Too weak", "Weak", "Okay", "Strong", "Excellent"];

  if (done) {
    return (
      <div className="mx-auto max-w-md px-6 py-24 text-center">
        <div className="mx-auto mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success">
          <Check className="h-8 w-8" />
        </div>
        <h1 className="font-serif text-3xl text-onyx">Verify your email</h1>
        <p className="mt-3 text-sm text-stone-600">
          We sent a verification link to your inbox. Click it to activate your account and start bidding.
          <FunctionMark id="F4.6" className="ml-2" />
        </p>
        <Link href="/" className="btn btn-primary mt-6 inline-flex">Back to home</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md px-6 py-16">
      <h1 className="font-serif text-4xl text-onyx">Create your account</h1>
      <p className="mt-2 text-sm text-stone-600">Free to join. Bid in your first auction within minutes.</p>

      <form
        onSubmit={(e) => { e.preventDefault(); setDone(true); pushToast({ title: "Welcome to JewelryRoom (demo)", tone: "success" }); }}
        className="mt-8 space-y-4"
      >
        <div>
          <label className="label">Full name</label>
          <input className="input" required placeholder="Eleanora Chen" />
        </div>
        <div>
          <label className="label">Email</label>
          <input className="input" type="email" required placeholder="you@example.com" />
        </div>
        <div>
          <label className="label">Password</label>
          <input
            className="input"
            type="password"
            required
            value={pwd}
            onChange={(e) => setPwd(e.target.value)}
            placeholder="8+ characters, mix in numbers & symbols"
          />
          {pwd ? (
            <div className="mt-2">
              <div className="flex gap-1">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={`h-1 flex-1 rounded-full ${i < s ? (s === 4 ? "bg-success" : s >= 3 ? "bg-gold" : "bg-amber-500") : "bg-stone-200"}`}
                  />
                ))}
              </div>
              <p className="mt-1 text-xs text-stone-500">{labels[s]}</p>
            </div>
          ) : null}
        </div>
        <div className="flex items-center gap-2 text-xs text-stone-500">
          <input type="checkbox" required className="accent-gold" />
          I agree to the Terms of Service and Privacy Policy.
        </div>
        <button type="submit" className="btn btn-primary w-full">
          Create account <FunctionMark id="F4.1" className="ml-1" />
        </button>

        <div className="my-4 flex items-center gap-3 text-xs text-stone-400">
          <span className="h-px flex-1 bg-stone-200" /> or <span className="h-px flex-1 bg-stone-200" />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button type="button" className="btn btn-outline">G Google</button>
          <button type="button" className="btn btn-outline">f Facebook</button>
        </div>
        <p className="text-center text-[11px] text-stone-500">
          New in v2 <FunctionMark id="F4.7" />
        </p>
      </form>

      <p className="mt-8 text-center text-sm text-stone-500">
        Already have an account?{" "}
        <Link href="/auth/login" className="text-onyx underline-offset-4 hover:underline">Sign in</Link>
      </p>
    </div>
  );
}
