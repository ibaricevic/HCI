import type { Metadata } from "next";
import AccountView from "@/components/auth/AccountView";

export const metadata: Metadata = {
  title: "Your Account",
  description: "Manage your Honey Heaven account.",
};

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <AccountView />
    </div>
  );
}
