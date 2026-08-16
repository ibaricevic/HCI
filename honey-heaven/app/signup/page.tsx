import type { Metadata } from "next";
import Link from "next/link";
import AuthCard from "@/components/auth/AuthCard";
import SignupForm from "@/components/auth/SignupForm";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create a Honey Heaven account.",
};

export default function SignupPage() {
  return (
    <AuthCard
      title="Join Honey Heaven"
      description="Create an account to check out faster next time."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-honey-indigo hover:underline">
            Log in
          </Link>
        </>
      }
    >
      <SignupForm />
    </AuthCard>
  );
}
