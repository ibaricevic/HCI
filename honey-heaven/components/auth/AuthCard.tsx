import Image from "next/image";
import type { ReactNode } from "react";

export default function AuthCard({
  title,
  description,
  children,
  footer,
}: {
  title: string;
  description: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="honeycomb-bg flex min-h-[calc(100vh-4rem)] items-center justify-center bg-honey-cream-dark px-4 py-16">
      <div className="w-full max-w-md rounded-2xl border border-honey-cream-dark bg-white p-8 shadow-sm">
        <div className="flex flex-col items-center gap-2 text-center">
          <Image
            src="/hh-logo-tt.png"
            alt="Honey Heaven logo"
            width={48}
            height={48}
            className="h-12 w-12 object-contain"
          />
          <h1 className="font-serif text-2xl font-bold text-honey-brown">{title}</h1>
          <p className="text-sm text-honey-brown-light/80">{description}</p>
        </div>

        <div className="mt-8">{children}</div>

        <p className="mt-6 text-center text-sm text-honey-brown-light/80">{footer}</p>
      </div>
    </div>
  );
}
