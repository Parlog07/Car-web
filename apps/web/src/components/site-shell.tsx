import Link from "next/link";
import { CarFront, LayoutDashboard, UserRound } from "lucide-react";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-surface bg-mesh text-text">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 sm:px-6 lg:px-8">
        <header className="sticky top-0 z-50 mt-4 rounded-full border border-white/10 bg-black/40 px-4 py-3 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-black">
                <CarFront className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-zinc-500">Morocco Elite</p>
                <p className="text-lg font-semibold text-white">Premier Rentals</p>
              </div>
            </Link>
            <nav className="hidden items-center gap-6 text-sm text-zinc-300 md:flex">
              <Link href="/cars">Fleet</Link>
              <Link href="/reserve">Reserve</Link>
              <Link href="/dashboard">Client Area</Link>
              <Link href="/admin">Admin</Link>
            </nav>
            <div className="flex items-center gap-3">
              <Link
                href="/dashboard"
                className="hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10 sm:inline-flex"
              >
                <UserRound className="mr-2 h-4 w-4" />
                Account
              </Link>
              <Link
                href="/admin"
                className="inline-flex rounded-full bg-accent px-4 py-2 text-sm font-medium text-black transition hover:scale-[1.02]"
              >
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Admin Panel
              </Link>
            </div>
          </div>
        </header>
        <main className="flex-1 py-8">{children}</main>
        <footer className="border-t border-white/10 py-6 text-sm text-zinc-500">
          Premium car rental platform for Morocco. Fast booking, secure contracts, elegant operations.
        </footer>
      </div>
    </div>
  );
}
