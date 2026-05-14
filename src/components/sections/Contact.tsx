import { SectionHeader } from "./Arena";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-32">
      <div className="absolute inset-0 neon-grid opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />

      <div className="relative mx-auto w-[min(1200px,94%)]">
        <SectionHeader eyebrow="// 05 — FIND THE GRID" title="JOIN THE TRON COMMUNITY" subtitle="Drop in, book a session, or DM us on WhatsApp — the arena's open till 1 AM, every night." />

        <div className="mt-16 grid gap-6 lg:grid-cols-5">
          {/* Map */}
          <div className="relative overflow-hidden rounded-sm border-neon lg:col-span-3 min-h-[420px]">
            <iframe
              title="TRON Gaming Zone location"
              src="https://www.google.com/maps?q=Susan+Road+Officer+Colony+Faisalabad&output=embed"
              className="absolute inset-0 h-full w-full grayscale-[60%] contrast-125 brightness-75"
              style={{ filter: "hue-rotate(180deg) invert(92%) contrast(1.1)" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[oklch(0.88_0.18_200)]/15 via-transparent to-[oklch(0.70_0.28_330)]/15 mix-blend-screen" />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[oklch(0.88_0.18_200/0.5)]" />
            <div className="absolute left-4 top-4 glass rounded-sm px-3 py-2 font-display text-[10px] tracking-[0.3em] text-[oklch(0.88_0.18_200)]">
              ● LIVE LOCATION · FAISALABAD
            </div>
            <a href="https://maps.google.com/?q=Susan+Road+Officer+Colony+Faisalabad" target="_blank" rel="noreferrer" className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-sm bg-grad-cyber px-4 py-2 font-display text-xs font-bold tracking-[0.2em] text-primary-foreground shadow-neon hover:scale-105 transition-transform">
              GET DIRECTIONS →
            </a>
          </div>

          {/* Cards */}
          <div className="space-y-4 lg:col-span-2">
            <InfoCard title="FIND US" lines={[
              "TRON Gaming Zone",
              "Susan Road, opposite Faizan-e-Madina,",
              "adjacent Fine Dine Restaurant,",
              "Officer Colony 1, Faisalabad.",
            ]} icon="◉" />
            <InfoCard title="OPEN LATE NIGHT" lines={["Daily · Until 1:00 AM", "Parking available on-site"]} icon="⏱" magenta />
            <div className="glass rounded-sm p-5">
              <div className="font-display text-[10px] tracking-[0.4em] text-[oklch(0.88_0.18_200)]">BOOK YOUR GAMING SESSION</div>
              <div className="mt-4 grid grid-cols-1 gap-3">
                <a href="tel:03295807908" className="group inline-flex items-center justify-between rounded-sm border border-[oklch(0.88_0.18_200/0.5)] bg-[oklch(0.88_0.18_200/0.05)] px-4 py-3 font-display text-xs tracking-[0.2em] hover:bg-[oklch(0.88_0.18_200/0.15)] hover:shadow-neon transition-all">
                  <span>CALL NOW</span>
                  <span className="text-[oklch(0.88_0.18_200)]">0329 5807908 →</span>
                </a>
                <a href="https://wa.me/923295807908" target="_blank" rel="noreferrer" className="group inline-flex items-center justify-between rounded-sm bg-grad-cyber px-4 py-3 font-display text-xs font-bold tracking-[0.2em] text-primary-foreground shadow-neon hover:scale-[1.02] transition-transform">
                  <span>BOOK ON WHATSAPP</span>
                  <span>↗</span>
                </a>
              </div>
              <div className="mt-5 flex items-center gap-3">
                {["IG", "FB", "TT", "YT", "X"].map(s => (
                  <a key={s} href="#" className="grid h-9 w-9 place-items-center rounded-sm border border-[oklch(0.88_0.18_200/0.4)] font-display text-[10px] tracking-widest text-[oklch(0.88_0.18_200)] hover:bg-[oklch(0.88_0.18_200/0.12)] hover:shadow-neon transition-all">{s}</a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({ title, lines, icon, magenta }: { title: string; lines: string[]; icon: string; magenta?: boolean }) {
  return (
    <div className={`group rounded-sm p-5 transition-all hover:-translate-y-1 ${magenta ? "glass-magenta hover:shadow-magenta" : "glass hover:shadow-neon"}`}>
      <div className="flex items-start gap-4">
        <span className={`font-display text-3xl ${magenta ? "text-[oklch(0.70_0.28_330)] text-glow-magenta" : "text-[oklch(0.88_0.18_200)] text-glow-cyan"}`}>{icon}</span>
        <div>
          <div className={`font-display text-[10px] tracking-[0.4em] ${magenta ? "text-[oklch(0.85_0.15_330)]" : "text-[oklch(0.88_0.18_200)]"}`}>{title}</div>
          <div className="mt-2 space-y-1 text-sm text-muted-foreground">
            {lines.map((l, i) => <div key={i}>{l}</div>)}
          </div>
        </div>
      </div>
    </div>
  );
}
