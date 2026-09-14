import Link from "next/link";
import { Calendar, LayoutDashboard, Sparkles, UserRound, Bookmark } from "lucide-react";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-surface bg-mesh text-text">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 sm:px-6 lg:px-8">
        <header className="sticky top-4 z-50 rounded-full border border-white/10 bg-black/50 px-5 py-3 backdrop-blur-2xl shadow-2xl">
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent to-emerald-400 text-black shadow-lg transition-transform group-hover:scale-105">
                <Sparkles className="h-5 w-5 fill-current text-black" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.35em] text-accent font-bold">Live Experience</p>
                <p className="text-lg font-bold text-white tracking-tight">EventFlow</p>
              </div>
            </Link>

            <nav className="hidden items-center gap-7 text-sm font-medium text-zinc-300 md:flex">
              <Link href="/events" className="transition hover:text-white">
                Browse Events
              </Link>
              <Link href="/dashboard" className="transition hover:text-white">
                My Tickets
              </Link>
              <Link href="/favorites" className="flex items-center gap-1.5 transition hover:text-white">
                <Bookmark className="h-3.5 w-3.5 text-accent" />
                Saved
              </Link>
              <Link href="/admin" className="transition hover:text-white">
                Admin Workspace
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <Link
                href="/dashboard"
                className="hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/15 sm:inline-flex items-center"
              >
                <UserRound className="mr-2 h-4 w-4 text-accent" />
                Profile
              </Link>
              <Link
                href="/admin"
                className="inline-flex items-center rounded-full bg-accent px-4 py-2 text-sm font-semibold text-black transition hover:brightness-110 hover:scale-[1.02] shadow-md shadow-accent/20"
              >
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Control Center
              </Link>
            </div>
          </div>
        </header>

        <main className="flex-1 py-8">{children}</main>

        <footer className="mt-12 border-t border-white/10 py-8 text-center text-sm text-zinc-500">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-accent" />
              <span className="font-semibold text-white">EventFlow Platform</span> &bull; Next-Gen Event Discovery & Ticketing
            </div>
            <div className="flex items-center gap-6 text-xs text-zinc-400">
              <Link href="/events" className="hover:text-white">Events</Link>
              <Link href="/dashboard" className="hover:text-white">Attendee Portal</Link>
              <Link href="/admin" className="hover:text-white">Organizer Dashboard</Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
