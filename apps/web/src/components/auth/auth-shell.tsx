export function AuthShell({
  eyebrow,
  title,
  description,
  children
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#d4ff3f1f,transparent_24%),linear-gradient(180deg,#050505_0%,#0b0f16_50%,#050505_100%)] px-4 py-10 text-white">
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-6xl gap-8 lg:grid-cols-[1fr_480px]">
        <section className="rounded-[40px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl lg:p-12">
          <p className="text-sm uppercase tracking-[0.4em] text-accent">{eyebrow}</p>
          <h1 className="mt-5 max-w-xl text-4xl font-semibold leading-tight lg:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-300">{description}</p>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {[
              "Role-based route protection",
              "Secure session cookies",
              "Clean validation and error states",
              "Dedicated admin and client experiences"
            ].map((item) => (
              <div key={item} className="rounded-[24px] border border-white/10 bg-black/25 px-5 py-4 text-sm text-zinc-300">
                {item}
              </div>
            ))}
          </div>
        </section>
        <section className="flex items-center">{children}</section>
      </div>
    </div>
  );
}
