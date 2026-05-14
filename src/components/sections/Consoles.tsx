import consoleImg from "@/assets/console-lounge.jpg";
import { SectionHeader } from "./Arena";

const cards = [
  { title: "Private Console Pods", desc: "Sound-isolated rooms for you and your squad.", icon: "▮" },
  { title: "4K Gaming Experience", desc: "Large OLED displays + HDR for cinematic gameplay.", icon: "▤" },
  { title: "Multiplayer Gaming", desc: "FIFA, CoD, Tekken, F1 — split-screen ready.", icon: "♟" },
  { title: "Premium Sound System", desc: "Surround audio that puts you inside the game.", icon: "♪" },
];

export function Consoles() {
  return (
    <section id="consoles" className="relative overflow-hidden py-32">
      <div className="absolute inset-0">
        <img src={consoleImg} alt="" className="h-full w-full object-cover opacity-25" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-[oklch(0.14_0.06_290)]/80 to-background" />
      </div>

      <div className="relative mx-auto w-[min(1200px,94%)]">
        <SectionHeader eyebrow="// 02 — CONSOLE LOUNGE" title="PLAYSTATION × XBOX PODS" subtitle="Relax into cyber-blue ambience with friends. Premium pods for couch-co-op, FIFA nights and competitive ranked grinds." />

        <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative">
            <div className="relative overflow-hidden rounded-sm border-neon">
              <img src={consoleImg} alt="Console gaming pods" className="aspect-[4/3] w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-tr from-[oklch(0.60_0.25_290)]/30 via-transparent to-[oklch(0.88_0.18_200)]/20 mix-blend-screen" />
              <div className="absolute inset-x-0 top-0 h-1/3 overflow-hidden opacity-30">
                <div className="absolute inset-x-0 h-1 bg-grad-cyber animate-scan" />
              </div>
              {/* floating console icons */}
              <FloatingIcon className="absolute left-6 top-6 animate-float" label="PS5" />
              <FloatingIcon className="absolute right-6 bottom-6 animate-float" style={{ animationDelay: "3s" }} label="XBOX" magenta />
            </div>
            <div className="absolute -inset-2 -z-10 bg-grad-cyber opacity-20 blur-3xl" />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {cards.map((c, i) => (
              <div key={i} className="group glass-magenta rounded-sm p-6 transition-all hover:-translate-y-1 hover:shadow-magenta">
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl text-[oklch(0.70_0.28_330)] text-glow-magenta">{c.icon}</span>
                  <span className="font-display text-[10px] tracking-[0.3em] text-muted-foreground">0{i+1}</span>
                </div>
                <h3 className="mt-5 font-display text-base font-bold tracking-wide">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
              </div>
            ))}
            <div className="sm:col-span-2 flex flex-wrap gap-2 pt-2">
              {["FIFA 24", "COD: MW3", "TEKKEN 8", "F1 24", "MORTAL KOMBAT", "GT7"].map(g => (
                <span key={g} className="rounded-full border border-[oklch(0.70_0.28_330/0.4)] bg-[oklch(0.70_0.28_330/0.08)] px-3 py-1 font-display text-[10px] tracking-[0.2em] text-[oklch(0.85_0.15_330)]">
                  {g}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FloatingIcon({ className, style, label, magenta }: { className?: string; style?: React.CSSProperties; label: string; magenta?: boolean }) {
  const c = magenta ? "oklch(0.70 0.28 330)" : "oklch(0.88 0.18 200)";
  return (
    <div className={className} style={style}>
      <div className="glass rounded-sm px-3 py-2 font-display text-xs tracking-[0.25em]" style={{ borderColor: c, boxShadow: `0 0 24px ${c}` }}>
        <span style={{ color: c }}>● {label}</span>
      </div>
    </div>
  );
}
