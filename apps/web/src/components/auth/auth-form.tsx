"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

type AuthMode = "client-login" | "client-register" | "admin-login";

const modeConfig: Record<
  AuthMode,
  {
    endpoint: string;
    submitLabel: string;
    title: string;
    footer: React.ReactNode;
  }
> = {
  "client-login": {
    endpoint: "/api/auth/login",
    submitLabel: "Sign in to Account",
    title: "Welcome Back",
    footer: (
      <p className="text-sm text-zinc-400">
        New to EventFlow?{" "}
        <Link href="/register" className="font-bold text-accent hover:underline">
          Create an account
        </Link>
      </p>
    )
  },
  "client-register": {
    endpoint: "/api/auth/register",
    submitLabel: "Create EventFlow Account",
    title: "Attendee & Organizer Registration",
    footer: (
      <p className="text-sm text-zinc-400">
        Already registered?{" "}
        <Link href="/login" className="font-bold text-accent hover:underline">
          Sign in
        </Link>
      </p>
    )
  },
  "admin-login": {
    endpoint: "/api/auth/admin/login",
    submitLabel: "Access Operations Dashboard",
    title: "Admin & Organizer Control Center",
    footer: (
      <p className="text-sm text-zinc-400">
        Attendee account?{" "}
        <Link href="/login" className="font-bold text-accent hover:underline">
          Sign in here
        </Link>
      </p>
    )
  }
};

export function AuthForm({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [role, setRole] = useState<"CLIENT" | "ORGANIZER">("CLIENT");
  const config = modeConfig[mode];

  const isRegister = mode === "client-register";

  return (
    <div className="w-full rounded-[36px] border border-white/10 bg-[#0b1017] p-8 shadow-2xl shadow-black/50 backdrop-blur-2xl">
      <div className="mb-6">
        <h2 className="text-2xl font-extrabold text-white">{config.title}</h2>
        <p className="mt-2 text-sm text-zinc-400">
          {isRegister
            ? "Sign up to reserve tickets, save favorite events, or publish your own events."
            : "Enter your account credentials to access your ticket portal."}
        </p>
      </div>

      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          setError(null);
          setSuccess(null);

          const formData = new FormData(event.currentTarget);
          const payload = Object.fromEntries(formData.entries());

          startTransition(async () => {
            let response: Response;

            try {
              response = await fetch(config.endpoint, {
                method: "POST",
                headers: {
                  "Content-Type": "application/json"
                },
                body: JSON.stringify(payload),
                credentials: "include"
              });
            } catch (error) {
              console.error("Authentication request failed", error);
              setError("Unable to connect to authentication server. Please check your connection.");
              return;
            }

            const data = (await response.json().catch(() => ({}))) as { message?: string; session?: any };

            if (!response.ok) {
              setError(data.message ?? "Authentication failed");
              return;
            }

            setSuccess(isRegister ? "Account created successfully! Redirecting..." : "Login successful! Redirecting...");
            router.refresh();
            const userRole = data.session?.role;
            if (userRole === "ADMIN" || userRole === "ORGANIZER") {
              window.location.href = "/admin";
            } else {
              window.location.href = "/dashboard";
            }
          });
        }}
      >
        {isRegister && (
          <div className="space-y-2">
            <span className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider">Account Role</span>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole("CLIENT")}
                className={`rounded-2xl border py-2.5 text-xs font-bold transition ${
                  role === "CLIENT"
                    ? "border-accent bg-accent/15 text-accent"
                    : "border-white/10 bg-white/5 text-zinc-400 hover:text-white"
                }`}
              >
                Attendee (Book Events)
              </button>
              <button
                type="button"
                onClick={() => setRole("ORGANIZER")}
                className={`rounded-2xl border py-2.5 text-xs font-bold transition ${
                  role === "ORGANIZER"
                    ? "border-accent bg-accent/15 text-accent"
                    : "border-white/10 bg-white/5 text-zinc-400 hover:text-white"
                }`}
              >
                Event Organizer
              </button>
            </div>
            <input type="hidden" name="role" value={role} />
          </div>
        )}

        {isRegister ? (
          <label className="block space-y-1">
            <span className="text-xs font-semibold text-zinc-300">Full Name</span>
            <input
              required
              name="fullName"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-accent"
              placeholder="John Doe"
            />
          </label>
        ) : null}

        <label className="block space-y-1">
          <span className="text-xs font-semibold text-zinc-300">Email Address</span>
          <input
            required
            type="email"
            name="email"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-accent"
            placeholder={mode === "admin-login" ? "admin@eventflow.com" : "john@example.com"}
          />
        </label>

        {isRegister ? (
          <label className="block space-y-1">
            <span className="text-xs font-semibold text-zinc-300">Phone Number</span>
            <input
              required
              name="phone"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-accent"
              placeholder="+1-555-0199"
            />
          </label>
        ) : null}

        <label className="block space-y-1">
          <span className="text-xs font-semibold text-zinc-300">Password</span>
          <input
            required
            type="password"
            name="password"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-accent"
            placeholder="••••••••"
          />
        </label>

        {isRegister ? (
          <label className="block space-y-1">
            <span className="text-xs font-semibold text-zinc-300">Confirm Password</span>
            <input
              required
              type="password"
              name="confirmPassword"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-accent"
              placeholder="••••••••"
            />
          </label>
        ) : null}

        {error ? <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-300">{error}</div> : null}
        {success ? <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-xs font-semibold text-emerald-300">{success}</div> : null}

        <button
          type="submit"
          disabled={isPending}
          className="mt-2 w-full rounded-full bg-accent px-5 py-3.5 text-sm font-extrabold text-black transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 shadow-lg shadow-accent/20"
        >
          {isPending ? "Authenticating..." : config.submitLabel}
        </button>
      </form>

      <div className="mt-6 border-t border-white/10 pt-4 text-center">{config.footer}</div>
    </div>
  );
}
