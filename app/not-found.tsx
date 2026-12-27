import Link from "next/link";
import { ArrowUpRight, Radio } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen min-h-[100svh] flex-col bg-black px-6 py-8 font-spaceGrotesk text-white sm:px-12 sm:py-10">
      <header className="flex items-center justify-between border-b border-white/15 pb-6">
        <Link
          href="/"
          aria-label="Radio Apex home"
          className="font-antonio text-2xl tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#FD1D35]"
        >
          RADIO <span className="text-[#FD1D35]">APEX</span>
        </Link>
        <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-white/50 sm:text-xs">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#FD1D35]" />
          Off frequency
        </span>
      </header>

      <section aria-labelledby="not-found-title" className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center py-14 sm:py-20">
        <p className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-white/60">
          <Radio aria-hidden="true" className="h-4 w-4 text-[#FD1D35]" />
          Error / Page not found
        </p>
        <p aria-hidden="true" className="-ml-1 mt-4 font-anton text-[clamp(8rem,30vw,22rem)] leading-none tracking-[-0.06em] text-[#FD1D35]">
          404<span className="text-white/20">.</span>
        </p>
        <div className="mt-8 flex flex-col gap-8 border-t border-white/15 pt-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-md">
            <h1 id="not-found-title" className="font-antonio text-4xl sm:text-5xl">Lost the signal?</h1>
            <p className="mt-4 text-sm leading-7 text-white/60 sm:text-base">
              This page may have moved or no longer exists. Head back to Radio Apex and find your frequency.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex min-h-12 w-fit shrink-0 items-center justify-center gap-8 rounded-full bg-[#FD1D35] px-6 py-4 text-xs font-bold uppercase tracking-[0.15em] transition-colors hover:bg-[#d91830] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Back to the station
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-[10px] uppercase tracking-[0.15em] text-white/40">
        <span>Independent sound. Always on.</span>
        <a href="mailto:hi@radioapex.com.tr" className="py-2 underline underline-offset-4 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
          Contact Radio Apex
        </a>
      </footer>
    </main>
  );
}
