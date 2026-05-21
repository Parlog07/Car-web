import { CarCard } from "@/components/car-card";
import { SectionHeading } from "@/components/section-heading";
import { cars } from "@/lib/data";

export default function CarsPage() {
  return (
    <div className="space-y-10">
      <SectionHeading
        eyebrow="Fleet"
        title="Premium vehicles with fast filters and clean decision-making"
        description="The listing layout combines strong imagery, pricing clarity, and availability status with filters designed for speed on mobile and desktop."
      />

      <section className="grid gap-6 rounded-[32px] border border-white/10 bg-white/5 p-6 lg:grid-cols-[300px_1fr]">
        <aside className="space-y-4 rounded-[28px] border border-white/10 bg-black/30 p-5">
          <h2 className="text-lg font-semibold text-white">Filters</h2>
          {[
            "Price range",
            "Brand",
            "Transmission",
            "Fuel type",
            "Seats",
            "Category",
            "Availability"
          ].map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-300">
              {item}
            </div>
          ))}
          <div className="rounded-2xl bg-accent px-4 py-3 text-center text-sm font-semibold text-black">Sort: Most premium</div>
        </aside>
        <div className="grid gap-6 xl:grid-cols-2">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </section>
    </div>
  );
}
