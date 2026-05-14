import heroImg from "@/assets/hero-arena.jpg";
import { Particles } from "@/components/Particles";

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden pt-28">
      {/* background image */}
      <div className="absolute inset-0">
        <img src={heroImg} alt="TRON Gaming Zone arena" className="h-full w-full object-cover opacity-50" width={1920} height={1088} />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
      </div>

      {/* animated grid floor */}
      <div className="absolute bottom-0 left-0 right-0 h-[50vh] overflow-hidden">
        <div className="grid-floor h-[120%] w-[200%] -translate-x-1/4" />
      </div>

      {/* scanlines */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-screen" style={{ backgroundImage: "repeating-linear-gradient(0deg, white 0 1px, transparent 1px 3px)" }} />

      <Particles count={40} />

      {/* floating controllers (svg) */}
      <FloatingController className="absolute left-[6%] top-[28%] w-20 animate-float" style={{ animationDelay: "0s" }} />
      <FloatingController className="absolute right-[8%] top-[40%] w-24 animate-float" style={{ animationDelay: "2s" }} magenta />
      <FloatingController className="absolute left-[12%] bottom-[20%] w-16 animate-float opacity-70" style={{ animationDelay: "4s" }} />

      <div className="relative mx-auto flex min-h-[80vh] w-[min(1200px,94%)] flex-col items-center justify-center text-center">
        <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[oklch(0.88_0.18_200/0.4)] bg-[oklch(0.88_0.18_200/0.06)] px-4 py-1.5 font-display text-[10px] tracking-[0.35em] text-[oklch(0.88_0.18_200)] backdrop-blur">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[oklch(0.88_0.18_200)] animate-pulse" />
          ★ 4.8 RATED GAMING ZONE IN FAISALABAD
        </div>

        <h1 className="font-display text-[clamp(2.8rem,9vw,8rem)] font-black leading-[0.95] tracking-tight">
          <span className="block text-shimmer">ENTER</span>
          <span className="block text-glow-cyan">THE <span className="text-shimmer">GRID</span></span>
        </h1>

        <p className="mt-6 max-w-2xl text-balance text-base md:text-lg text-muted-foreground">
          PS5 pods, Xbox Series S lounges, 200Hz gaming rigs, motion racing simulators
          and live esports tournaments — all under one neon-lit roof.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a href="#contact" className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-sm bg-grad-cyber px-8 py-4 font-display text-sm font-bold tracking-[0.2em] text-primary-foreground shadow-neon transition-transform hover:scale-105">
            <span className="relative z-10">BOOK YOUR SLOT</span>
            <span className="relative z-10">→</span>
            <span className="absolute inset-0 -translate-x-full bg-white/30 transition-transform duration-500 group-hover:translate-x-full" />
          </a>
          <a href="#arena" className="group inline-flex items-center justify-center gap-2 rounded-sm border border-[oklch(0.88_0.18_200/0.5)] bg-[oklch(0.88_0.18_200/0.04)] px-8 py-4 font-display text-sm font-bold tracking-[0.2em] text-[oklch(0.88_0.18_200)] backdrop-blur transition-all hover:bg-[oklch(0.88_0.18_200/0.12)] hover:shadow-neon">
            EXPLORE ARENA
            <span className="transition-transform group-hover:translate-x-1">↗</span>
          </a>
        </div>

        {/* HUD corners */}
        <div className="mt-16 grid w-full max-w-3xl grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { k: "200Hz", v: "Gaming PCs" },
            { k: "40+", v: "Stations" },
            { k: "24/7", v: "Fast Internet" },
            { k: "1 AM", v: "Open Late" },
          ].map((s, i) => (
            <div key={i} className="glass clip-cyber px-4 py-3 text-left">
              <div className="font-display text-2xl font-bold text-glow-cyan">{s.k}</div>
              <div className="text-[10px] tracking-[0.25em] text-muted-foreground uppercase">{s.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FloatingController({ className, style, magenta }: { className?: string; style?: React.CSSProperties; magenta?: boolean }) {
  const color = magenta ? "oklch(0.70 0.28 330)" : "oklch(0.88 0.18 200)";
  return (
    <svg viewBox="0 0 64 40" className={className} style={{ filter: `drop-shadow(0 0 12px ${color})`, ...style }} fill="none" stroke={color} strokeWidth="1.5">
      <path d="M14 8 C 6 8 2 16 2 24 C 2 32 6 36 10 36 C 14 36 16 30 20 30 H 44 C 48 30 50 36 54 36 C 58 36 62 32 62 24 C 62 16 58 8 50 8 H 14 Z" />
      <circle cx="18" cy="20" r="2" />
      <circle cx="14" cy="16" r="1.2" />
      <circle cx="14" cy="24" r="1.2" />
      <circle cx="22" cy="20" r="1.2" />
      <circle cx="46" cy="20" r="2" />
      <circle cx="50" cy="20" r="2" />
    </svg>
  );
}
