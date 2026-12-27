import Link from "next/link";
import type { ReactNode } from "react";

export default function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-12 font-spaceGrotesk sm:py-20">
      <Link href="/" className="text-sm text-white/70 underline underline-offset-4 hover:text-white">
        Back to Radio Apex
      </Link>
      <h1 className="mt-10 font-antonio text-5xl text-[#FD1D35] sm:text-6xl">{title}</h1>
      <div className="mt-10 space-y-8 text-base leading-8 text-white/80 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-white [&_p+p]:mt-4 [&_a]:underline [&_a]:underline-offset-4 [&_a]:text-white">
        {children}
      </div>
      <nav aria-label="Legal" className="mt-12 flex flex-wrap gap-6 border-t border-white/15 pt-6 text-sm text-white/80">
        <Link href="/privacy" className="underline underline-offset-4">Privacy Policy</Link>
        <Link href="/terms" className="underline underline-offset-4">Terms of Use</Link>
        <a href="mailto:hi@radioapex.com.tr" className="underline underline-offset-4">Contact</a>
      </nav>
    </main>
  );
}
