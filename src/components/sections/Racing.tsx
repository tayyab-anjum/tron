import racingImg from "@/assets/racing-sim.jpg";

export function Racing() {
  return (
    <section id="racing" className="relative overflow-hidden py-32">
      <div className="absolute inset-0">
        <img src={racingImg} alt="" className="h-full w-full object-cover opacity-40" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-background" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-transparent to-background" />
      </div>

      {/* speed streaks */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} className="absolute h-px w-[40%] bg-grad-speed opacity-60 animate-drift" style={{
            top: `${(i * 7) % 100}%`,
            left: `${(i * 13) % 60}%`,
            animationDelay: `${i * 0.4}s`,
            animationDuration: `${5 + (i % 5)}s`,
          }} />
        ))}
      </div>

      <div className="relative mx-auto w-[min(1200px,94%)]">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="font-display text-[10px] tracking-[0.4em] text-[oklch(0.68_0.22_25)]">
              // 03 — RACING SIMULATORS
            </div>
            <h2 className="mt-4 font-display text-[clamp(2.5rem,7vw,5rem)] font-black leading-[0.95]">
              <span className="block text-shimmer">FULL</span>
              <span className="block" style={{ color: "oklch(0.85 0.18 200)", textShadow: "0 0 24px oklch(0.85 0.18 200 / 0.7)" }}>THROTTLE.</span>
              <span className="block text-glow-magenta" style={{ color: "oklch(0.68 0.22 25)" }}>ZERO LAG.</span>
            </h2>
            <p className="mt-6 max-w-md text-muted-foreground">
              Force-feedback steering, motion-rigged seats and triple-curved displays drop you straight into a cyberpunk circuit. Built to go viral, built to win.
            </p>
            <ul className="mt-8 space-y-3">
              {["Force-feedback steering wheels", "Triple 49\" curved displays", "Motion-platform racing rigs", "LED-synced cockpit lighting"].map(t => (
                <li key={t} className="flex items-center gap-3 text-sm">
                  <span className="h-px w-8 bg-grad-speed" />
                  <span className="font-display tracking-widest text-foreground">{t.toUpperCase()}</span>
                </li>
              ))}
            </ul>
            <a href="#contact" className="mt-10 inline-flex items-center gap-3 overflow-hidden rounded-sm bg-grad-speed px-8 py-4 font-display text-sm font-bold tracking-[0.2em] text-background shadow-neon transition-transform hover:scale-105">
              EXPERIENCE REAL RACING <span>→</span>
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="group relative overflow-hidden rounded-sm border-neon">
              <img src={racingImg} alt="Racing simulator rig" className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              <div className="absolute left-4 top-4 glass rounded-sm px-3 py-1.5 font-display text-[10px] tracking-[0.3em] text-[oklch(0.88_0.18_200)]">● LIVE TRACK</div>
              <div className="absolute right-4 top-4 glass rounded-sm px-3 py-1.5 font-display text-[10px] tracking-[0.3em] text-[oklch(0.68_0.22_25)]">320 KM/H</div>
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div>
                  <div className="font-display text-[10px] tracking-[0.3em] text-muted-foreground">LAP 04/12</div>
                  <div className="font-display text-2xl font-bold text-glow-cyan">01:24.330</div>
                </div>
                <div className="hidden sm:block w-40">
                  <div className="font-display text-[10px] tracking-[0.3em] text-muted-foreground mb-1">RPM</div>
                  <div className="h-1.5 rounded-full bg-background/60 overflow-hidden">
                    <div className="h-full w-[78%] bg-grad-speed animate-pulse-glow" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
