import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, CheckCircle2, Fuel, Gauge, Shield, Users } from "lucide-react";

import { cars } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

type DetailsPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function CarDetailsPage({ params }: DetailsPageProps) {
  const { slug } = await params;
  const car = cars.find((item) => item.slug === slug);

  if (!car) {
    notFound();
  }

  return (
    <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-6">
        <div className="relative h-[420px] overflow-hidden rounded-[36px] border border-white/10">
          <Image src={car.heroImage} alt={`${car.brand} ${car.model}`} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
          <div className="absolute bottom-6 left-6">
            <p className="text-sm uppercase tracking-[0.35em] text-accent">{car.brand}</p>
            <h1 className="mt-2 text-4xl font-semibold text-white">{car.model}</h1>
            <p className="mt-2 text-zinc-300">{car.year} • {car.category} • {car.color}</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {car.gallery.map((image, index) => (
            <div key={image} className="relative h-40 overflow-hidden rounded-[26px] border border-white/10">
              <Image src={image} alt={`${car.model} gallery ${index + 1}`} fill className="object-cover" />
            </div>
          ))}
        </div>

        <div className="grid gap-6 rounded-[32px] border border-white/10 bg-white/5 p-6 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-white">Vehicle specifications</h2>
            <div className="mt-5 grid gap-4 text-sm text-zinc-300">
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3"><Gauge className="h-4 w-4 text-accent" />{car.transmission}</div>
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3"><Fuel className="h-4 w-4 text-accent" />{car.fuel}</div>
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3"><Users className="h-4 w-4 text-accent" />{car.seats} seats</div>
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3"><CalendarDays className="h-4 w-4 text-accent" />Availability: {car.availability}</div>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-white">Included services</h2>
            <div className="mt-5 space-y-3">
              {car.included.map((item) => (
                <div key={item} className="flex items-center gap-3 text-zinc-300">
                  <CheckCircle2 className="h-5 w-5 text-accent" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-[32px] border border-white/10 bg-white/5 p-6">
          <h2 className="text-2xl font-semibold text-white">Insurance, deposit, and mileage rules</h2>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <div className="rounded-[24px] border border-white/10 bg-black/25 p-5">
              <Shield className="h-5 w-5 text-accent" />
              <h3 className="mt-3 text-lg font-semibold text-white">Insurance</h3>
              <p className="mt-2 text-sm text-zinc-400">{car.insurance}</p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-black/25 p-5">
              <h3 className="text-lg font-semibold text-white">Deposit</h3>
              <p className="mt-2 text-sm text-zinc-400">{formatCurrency(car.deposit)} held securely during rental.</p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-black/25 p-5">
              <h3 className="text-lg font-semibold text-white">Mileage rules</h3>
              <p className="mt-2 text-sm text-zinc-400">250 km/day included. Concierge upgrade available for longer road trips.</p>
            </div>
          </div>
        </div>
      </div>

      <aside className="xl:sticky xl:top-28 xl:self-start">
        <div className="rounded-[32px] border border-white/10 bg-black/50 p-6 shadow-glow backdrop-blur-xl">
          <p className="text-sm uppercase tracking-[0.35em] text-zinc-500">Sticky reservation box</p>
          <div className="mt-4">
            <h2 className="text-3xl font-semibold text-white">{formatCurrency(car.pricePerDay)}</h2>
            <p className="text-sm text-zinc-400">per day, taxes excluded</p>
          </div>
          <div className="mt-6 space-y-4">
            <input type="date" className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-accent" />
            <input type="date" className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-accent" />
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-zinc-300">
              4 days estimated total: <span className="font-semibold text-white">{formatCurrency(car.pricePerDay * 4)}</span>
            </div>
            <Link href={`/reserve?car=${car.slug}`} className="inline-flex w-full justify-center rounded-full bg-accent px-4 py-4 text-sm font-semibold text-black transition hover:scale-[1.02]">
              Reserve this vehicle
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}
