"use client";

import Link from "next/link";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { LogOut, ShoppingBag, User } from "lucide-react";
import { useAuthUser, clearAuthUser } from "@/lib/auth";

export default function AccountView() {
  const user = useAuthUser();
  const router = useRouter();

  function handleLogout() {
    clearAuthUser();
    toast.success("You've been logged out.");
    router.push("/");
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-honey-cream-dark py-24 text-center">
        <User className="h-12 w-12 text-honey-brown-light/40" aria-hidden="true" />
        <div>
          <p className="font-serif text-xl font-semibold text-honey-brown">
            You&apos;re not logged in
          </p>
          <p className="mt-1 text-sm text-honey-brown-light/70">
            Log in or create an account to see your details here.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/login"
            className="rounded-lg bg-honey-indigo px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-honey-indigo/90"
          >
            Log In
          </Link>
          <Link
            href="/signup"
            className="rounded-lg border-2 border-honey-brown/20 px-6 py-3 text-sm font-semibold text-honey-brown transition-colors hover:bg-honey-cream"
          >
            Sign Up
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl">
      <div className="rounded-2xl border border-honey-cream-dark bg-white p-8">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-honey-amber/20">
            <User className="h-7 w-7 text-honey-brown" aria-hidden="true" />
          </div>
          <div>
            <h1 className="font-serif text-2xl font-bold text-honey-brown">
              Welcome back, {user.name.split(" ")[0]}
            </h1>
            <p className="text-sm text-honey-brown-light/70">{user.email}</p>
          </div>
        </div>

        <p className="mt-6 rounded-lg bg-honey-amber/10 px-4 py-3 text-sm text-honey-brown">
          This is a demo account — order history and saved details aren&apos;t tracked here,
          but your cart still works and persists between visits.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/shop"
            className="flex flex-1 items-center justify-center gap-2 rounded-lg border-2 border-honey-brown/20 px-4 py-2.5 text-sm font-semibold text-honey-brown transition-colors hover:bg-honey-cream"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            Continue Shopping
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-honey-indigo px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-honey-indigo/90"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
}
