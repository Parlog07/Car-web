import type { Metadata } from "next";

import "./globals.css";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Premier Rentals Morocco",
  description: "Luxury car rental platform with a premium booking flow and fleet management dashboard.",
  openGraph: {
    title: "Premier Rentals Morocco",
    description: "Reserve premium cars in Morocco in under a minute.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
