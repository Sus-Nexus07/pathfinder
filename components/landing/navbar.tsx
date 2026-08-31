import Link from "next/link";
import { ArrowUpRight, Route } from "lucide-react";

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-black/30 px-4 py-3 backdrop-blur-xl sm:px-5">
        <Link
          href="/"
          className="group flex items-center gap-2.5"
          aria-label="PathFinder home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300 transition-transform duration-300 group-hover:scale-105">
            <Route size={18} strokeWidth={2} />
          </span>

          <span className="text-sm font-semibold tracking-[0.18em] text-white">
            PATHFINDER
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="#project"
            className="text-sm text-white/60 transition-colors hover:text-white"
          >
            Project
          </Link>

          <Link
            href="#how-it-works"
            className="text-sm text-white/60 transition-colors hover:text-white"
          >
            How It Works
          </Link>

          <Link
            href="#team"
            className="text-sm text-white/60 transition-colors hover:text-white"
          >
            Team
          </Link>
        </div>

        <Link
          href="/assessment"
          className="group flex items-center gap-2 rounded-full border border-white/10 bg-white px-4 py-2 text-sm font-medium text-black transition-all duration-300 hover:bg-violet-200"
        >
          Build My Path
          <ArrowUpRight
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </nav>
    </header>
  );
}