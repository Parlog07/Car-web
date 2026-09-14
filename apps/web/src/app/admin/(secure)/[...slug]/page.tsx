import { notFound } from "next/navigation";

const sectionMap: Record<string, { title: string; description: string; actions: string[] }> = {
  cars: {
    title: "Fleet overview",
    description: "Manage inventory, edit listings, upload images, and keep availability accurate across the booking funnel.",
    actions: ["Add car", "Edit car", "Delete car", "Manage availability", "Upload images"]
  },
  reservations: {
    title: "Reservations",
    description: "Review all reservations, filter by status, and keep the rental lifecycle moving with minimal clicks.",
    actions: ["All reservations", "Pending", "Active", "Completed", "Cancelled"]
  },
  calendar: {
    title: "Reservation calendar",
    description: "Watch upcoming pickups, returns, overlaps, and vehicle availability from a scheduling-first view.",
    actions: ["Reservation calendar", "Car availability", "Reservation timeline"]
  },
  clients: {
    title: "Clients",
    description: "Inspect customer profiles, histories, account state, and operational notes from one workspace.",
    actions: ["All users", "View profiles", "Ban or suspend users", "Reservation history"]
  },
  invoices: {
    title: "Invoices",
    description: "Generate billing documents and prepare downloadable PDF exports tied to reservations.",
    actions: ["Generate invoices", "Download PDFs"]
  },
  contracts: {
    title: "Contracts",
    description: "Prepare rental agreements with export-ready document workflows.",
    actions: ["Generate rental contracts", "Export PDFs"]
  },
  expenses: {
    title: "Expenses",
    description: "Track operational spending to understand real profitability.",
    actions: ["Add expenses", "Track business costs"]
  },
  analytics: {
    title: "Analytics",
    description: "Measure revenue, booking demand, and fleet usage with faster decision support.",
    actions: ["Revenue charts", "Reservation analytics", "Fleet usage"]
  },
  settings: {
    title: "Settings",
    description: "Control company details, pricing policy, and administrator preferences from one place.",
    actions: ["Company settings", "Pricing settings", "Admin account settings"]
  }
};

export default async function AdminSectionPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const section = slug[0];

  if (!section) {
    notFound();
  }

  const content = sectionMap[section];

  if (!content) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-accent">Admin module</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">{content.title}</h1>
        <p className="mt-3 max-w-3xl text-zinc-400">{content.description}</p>
      </div>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {content.actions.map((item) => (
          <div key={item} className="rounded-[28px] border border-white/10 bg-white/5 p-5">
            <h2 className="text-lg font-semibold text-white">{item}</h2>
            <p className="mt-3 text-sm text-zinc-400">This section is ready to be connected to dedicated CRUD and analytics workflows.</p>
          </div>
        ))}
      </section>
    </div>
  );
}
