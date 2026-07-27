"use client";

import { useState } from "react";
import { User, Mail, Lock, MessageCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { siteConfig, whatsappLink } from "@/lib/site-config";

export default function AccountPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");

  return (
    <div className="mx-auto max-w-md px-6 py-8">
      <Breadcrumbs items={[{ name: "My Account", href: "/account" }]} />
      <h1 className="text-ink mb-2 text-2xl font-extrabold tracking-tight">
        {mode === "signin" ? "Welcome Back" : "Create Your Account"}
      </h1>
      <p className="text-ink-muted mb-8 text-sm">
        Track orders, save your wishlist and check out faster.
      </p>

      <div className="border-border mb-6 flex rounded-full border p-1">
        <button
          type="button"
          onClick={() => setMode("signin")}
          className={`flex-1 rounded-full py-2 text-sm font-semibold transition-colors ${mode === "signin" ? "bg-primary-600 text-white" : "text-ink-muted"}`}
        >
          Sign In
        </button>
        <button
          type="button"
          onClick={() => setMode("signup")}
          className={`flex-1 rounded-full py-2 text-sm font-semibold transition-colors ${mode === "signup" ? "bg-primary-600 text-white" : "text-ink-muted"}`}
        >
          Create Account
        </button>
      </div>

      <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
        {mode === "signup" && (
          <div>
            <Label htmlFor="account-name">Full Name</Label>
            <div className="relative">
              <User className="text-ink-subtle pointer-events-none absolute top-3.5 left-3.5 h-4 w-4" />
              <Input id="account-name" className="pl-10" placeholder="Jane Doe" />
            </div>
          </div>
        )}
        <div>
          <Label htmlFor="account-email">Email Address</Label>
          <div className="relative">
            <Mail className="text-ink-subtle pointer-events-none absolute top-3.5 left-3.5 h-4 w-4" />
            <Input
              id="account-email"
              type="email"
              className="pl-10"
              placeholder="you@example.com"
            />
          </div>
        </div>
        <div>
          <Label htmlFor="account-password">Password</Label>
          <div className="relative">
            <Lock className="text-ink-subtle pointer-events-none absolute top-3.5 left-3.5 h-4 w-4" />
            <Input id="account-password" type="password" className="pl-10" placeholder="••••••••" />
          </div>
        </div>
        <Button type="submit" size="lg" disabled>
          {mode === "signin" ? "Sign In" : "Create Account"}
        </Button>
        <p className="text-ink-subtle text-center text-xs">Account sign-in is coming soon.</p>
      </form>

      <div className="bg-surface-muted mt-8 rounded-2xl p-5 text-center">
        <p className="text-ink-muted text-sm">Prefer not to create an account?</p>
        <p className="text-ink mt-1 text-sm font-semibold">
          Order directly over WhatsApp — no account needed.
        </p>
        <Button variant="whatsapp" className="mt-3" asChild>
          <a
            href={whatsappLink(`Hi ${siteConfig.name}! I'd like to place an order.`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="h-4 w-4" /> Order via WhatsApp
          </a>
        </Button>
      </div>
    </div>
  );
}
