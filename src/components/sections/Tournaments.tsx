import tournamentImg from "@/assets/tournament.jpg";
import { SectionHeader } from "./Arena";

const upcoming = [
  { game: "Valorant", date: "MAY 24", prize: "₨ 80,000", slots: "16/16", status: "FULL" },
  { game: "Tekken 8", date: "JUN 02", prize: "₨ 50,000", slots: "12/32", status: "OPEN" },
  { game: "FIFA 24", date: "JUN 14", prize: "₨ 40,000", slots: "8/16", status: "OPEN" },
  { game: "COD Warzone", date: "JUN 28", prize: "₨ 120,000", slots: "3/24", status: "OPEN" },
];

const leaderboard = [
  { rank: 1, name: "NEON_RX", pts: 4820, team: "Grid Runners" },
  { rank: 2, name: "VOLT.SHIRO", pts: 4615, team: "Cyan Cartel" },
  { rank: 3, name: "AXIOM-77", pts: 4402, team: "Null Sector" },
  { rank: 4, name: "M4GENTA", pts: 4188, team: "Hex Squad" },
  { rank: 5, name: "ZER0DAY", pts: 3995, team: "Bytewolves" },
];

export function Tournaments() {
  return (
    <section id="tournaments" className="relative overflow-hidden py-32">
      <div className="absolute inset-0">
        <img src={tournamentImg} alt="" className="h-full w-full object-cover opacity-25" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-background" />
      </div>
      <div className="absolute inset-0 neon-grid opacity-20" />

      <div className="relative mx-auto w-[min(1200px,94%)]">
        <SectionHeader eyebrow="// 04 — TOURNAMENTS" title="COMPETE. CONQUER. CASH OUT." subtitle="Weekly brackets, monthly LANs, and seasonal championships streamed live from our esports stage." />

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {/* Upcoming */}
          <div className="lg:col-span-2 glass rounded-sm p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm tracking-[0.3em] text-[oklch(0.88_0.18_200)]">UPCOMING BRACKETS</h3>
              <span className="font-display text-[10px] tracking-[0.3em] text-muted-foreground animate-pulse">● LIVE FEED</span>
            </div>
            <div className="mt-6 divide-y divide-[oklch(0.88_0.18_200/0.15)]">
              {upcoming.map((t, i) => (
                <div key={i} className="grid grid-cols-12 items-center gap-3 py-4 group hover:bg-[oklch(0.88_0.18_200/0.04)] transition-colors px-2 -mx-2 rounded-sm">
                  <div className="col-span-2 font-display text-xs tracking-[0.25em] text-muted-foreground">{t.date}</div>
                  <div className="col-span-4 font-display text-base font-bold tracking-wide">{t.game}</div>
                  <div className="col-span-3 font-display text-sm text-glow-cyan">{t.prize}</div>
                  <div className="col-span-2 font-display text-xs text-muted-foreground">{t.slots}</div>
                  <div className="col-span-1 flex justify-end">
                    <span className={`rounded-sm px-2 py-1 font-display text-[10px] tracking-[0.2em] ${t.status === "OPEN" ? "bg-[oklch(0.88_0.18_200/0.15)] text-[oklch(0.88_0.18_200)]" : "bg-[oklch(0.70_0.28_330/0.15)] text-[oklch(0.85_0.15_330)]"}`}>{t.status}</span>
                  </div>
                </div>
              ))}
            </div>
            <a href="https://wa.me/923295807908?text=Hi%20TRON%2C%20I%20want%20to%20register%20my%20team%20for%20a%20tournament" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-sm bg-grad-cyber px-6 py-3 font-display text-xs font-bold tracking-[0.2em] text-primary-foreground shadow-neon hover:scale-105 transition-transform">
              REGISTER ON WHATSAPP →
            </a>
          </div>

          {/* Prize pool & leaderboard */}
          <div className="space-y-6">
            <div className="relative overflow-hidden rounded-sm border-neon bg-background/40 p-6 text-center">
              <div className="font-display text-[10px] tracking-[0.3em] text-muted-foreground">REQUEST A TOURNAMENT</div>
              <div className="mt-3 font-display text-2xl font-black text-glow-cyan leading-tight">DM US ON WHATSAPP</div>
              <p className="mt-2 text-xs text-muted-foreground">Pick your game, format & squad size — we'll set it up.</p>
              <a href="https://wa.me/923295807908?text=Hi%20TRON%2C%20I%20want%20to%20request%20a%20tournament" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-sm bg-grad-cyber px-5 py-2.5 font-display text-xs font-bold tracking-[0.2em] text-primary-foreground shadow-neon hover:scale-105 transition-transform">
                REQUEST ON WHATSAPP →
              </a>
              <div className="absolute inset-x-0 top-0 h-1 overflow-hidden opacity-50">
                <div className="h-full bg-grad-cyber animate-scan" />
              </div>
            </div>

            <div className="glass-magenta rounded-sm p-6">
              <h3 className="font-display text-sm tracking-[0.3em] text-[oklch(0.85_0.15_330)]">LEADERBOARD</h3>
              <ul className="mt-4 space-y-3">
                {leaderboard.map(p => (
                  <li key={p.rank} className="flex items-center gap-3 group">
                    <span className={`font-display text-lg font-bold w-6 ${p.rank === 1 ? "text-glow-cyan" : "text-muted-foreground"}`}>{String(p.rank).padStart(2, "0")}</span>
                    <div className="flex-1 min-w-0">
                      <div className="font-display text-sm tracking-wide truncate">{p.name}</div>
                      <div className="text-[10px] text-muted-foreground tracking-widest">{p.team}</div>
                    </div>
                    <span className="font-display text-sm text-glow-magenta">{p.pts}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Winner highlight */}
        <div className="mt-12 relative overflow-hidden rounded-sm glass p-8 md:p-10">
          <div className="grid gap-6 md:grid-cols-3 items-center">
            <div>
              <div className="font-display text-[10px] tracking-[0.4em] text-[oklch(0.70_0.28_330)]">CHAMPION · APRIL</div>
              <div className="mt-2 font-display text-3xl font-black text-glow-cyan">GRID RUNNERS</div>
              <div className="mt-1 text-sm text-muted-foreground">Won the Valorant Spring Invitational, 13-7 in finals.</div>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center md:col-span-2">
              {[
                { k: "13-7", v: "Final score" },
                { k: "₨ 80K", v: "Prize" },
                { k: "5-0", v: "Bracket run" },
              ].map((s, i) => (
                <div key={i} className="border-neon rounded-sm py-4">
                  <div className="font-display text-2xl font-bold text-glow-cyan">{s.k}</div>
                  <div className="text-[10px] tracking-[0.25em] text-muted-foreground uppercase">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
