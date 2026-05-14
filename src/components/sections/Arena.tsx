import { Particles } from "@/components/Particles";

const features = [
  { title: "200Hz Gaming PCs", desc: "RTX-powered rigs with high-refresh displays for buttery competitive play.", icon: "▣" },
  { title: "Ultra-Low Latency", desc: "Wired fiber, sub-5ms ping, optimized routing for esports titles.", icon: "⚡" },
  { title: "Mechanical Keyboards", desc: "Hot-swap switches, per-key RGB, low-actuation gaming keys.", icon: "⌨" },
  { title: "Pro Gaming Chairs", desc: "Lumbar-supported racing-style seats for marathon sessions.", icon: "♛" },
  { title: "RGB Synced Setup", desc: "Every station bathed in synchronized cyan & magenta lighting.", icon: "✦" },
  { title: "Premium Accessories", desc: "Studio headsets, precision mice, broadcast-grade mics.", icon: "✱" },
];

const stats = [
  { k: "40+", v: "Gaming Setups" },
  { k: "24/7", v: "High-Speed Internet" },
  { k: "100+", v: "Latest AAA Games" },
  { k: "5ms", v: "Avg Latency" },
];

export function Arena() {
  return (
    <section id="arena" className="relative overflow-hidden py-32">
      <div className="absolute inset-0 neon-grid opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      <Particles count={20} />

      <div className="relative mx-auto w-[min(1200px,94%)]">
        <SectionHeader eyebrow="// 01 — THE ARENA" title="ESPORTS-GRADE BATTLE STATIONS" subtitle="Engineered for ranked grinders, content creators and weekend warriors. Every station tuned to a tournament-ready spec." />

        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <article key={i} className="group relative overflow-hidden rounded-sm glass p-6 transition-all hover:-translate-y-1 hover:shadow-neon">
              <div className="absolute inset-x-0 top-0 h-px bg-grad-cyber opacity-60 group-hover:opacity-100" />
              <div className="absolute -inset-px rounded-sm bg-grad-cyber opacity-0 blur-xl transition-opacity group-hover:opacity-20" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl text-[oklch(0.88_0.18_200)] text-glow-cyan">{f.icon}</span>
                  <span className="font-display text-xs tracking-[0.3em] text-muted-foreground">0{i+1}</span>
                </div>
                <h3 className="mt-6 font-display text-lg font-bold tracking-wide">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-[oklch(0.88_0.18_200/0.4)] to-transparent" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={i} className="relative overflow-hidden rounded-sm border-neon bg-background/40 p-6 text-center">
              <div className="absolute inset-x-0 top-0 h-px bg-grad-cyber" />
              <div className="font-display text-4xl md:text-5xl font-black text-shimmer">{s.k}</div>
              <div className="mt-2 text-[10px] tracking-[0.3em] text-muted-foreground uppercase">{s.v}</div>
              <div className="absolute inset-x-0 bottom-0 h-px bg-grad-cyber" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionHeader({ eyebrow, title, subtitle, center = true }: { eyebrow: string; title: string; subtitle?: string; center?: boolean }) {
  return (
    <div className={center ? "text-center" : ""}>
      <div className={`inline-flex items-center gap-2 font-display text-[10px] tracking-[0.4em] text-[oklch(0.88_0.18_200)]`}>
        <span className="h-px w-8 bg-[oklch(0.88_0.18_200)]" />
        {eyebrow}
        <span className="h-px w-8 bg-[oklch(0.88_0.18_200)]" />
      </div>
      <h2 className="mt-4 font-display text-[clamp(2rem,5vw,3.5rem)] font-black leading-[1.05] tracking-tight">
        <span className="text-glow-cyan">{title}</span>
      </h2>
      {subtitle && <p className={`mt-4 ${center ? "mx-auto" : ""} max-w-2xl text-muted-foreground`}>{subtitle}</p>}
    </div>
  );
}
