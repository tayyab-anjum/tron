import { useState } from "react";

const links = [
  { href: "#arena", label: "Arena" },
  { href: "#consoles", label: "Consoles" },
  { href: "#racing", label: "Racing" },
  { href: "#tournaments", label: "Tournaments" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-4 flex w-[min(1200px,94%)] items-center justify-between glass clip-cyber px-5 py-3">
        <a href="#top" className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-full bg-[oklch(0.88_0.18_200)] shadow-neon animate-pulse-glow" />
          <span className="font-display text-lg font-bold tracking-[0.25em] text-glow-cyan">TRON</span>
          <span className="font-display text-xs tracking-[0.4em] text-muted-foreground">/ GAMING ZONE</span>
        </a>
        <nav className="hidden md:flex items-center gap-7 text-sm">
          {links.map(l => (
            <a key={l.href} href={l.href} className="relative font-display tracking-widest text-muted-foreground hover:text-[oklch(0.88_0.18_200)] transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-[oklch(0.88_0.18_200)] after:transition-all hover:after:w-full">
              {l.label.toUpperCase()}
            </a>
          ))}
        </nav>
        <a href="#contact" className="hidden md:inline-flex items-center gap-2 rounded-sm border border-[oklch(0.88_0.18_200/0.5)] bg-[oklch(0.88_0.18_200/0.08)] px-4 py-2 font-display text-xs tracking-[0.2em] text-[oklch(0.88_0.18_200)] hover:bg-[oklch(0.88_0.18_200/0.18)] hover:shadow-neon transition-all">
          BOOK NOW
        </a>
        <button onClick={() => setOpen(!open)} className="md:hidden text-foreground" aria-label="Menu">
          <div className="space-y-1.5">
            <span className="block h-0.5 w-6 bg-[oklch(0.88_0.18_200)]" />
            <span className="block h-0.5 w-6 bg-[oklch(0.88_0.18_200)]" />
            <span className="block h-0.5 w-6 bg-[oklch(0.88_0.18_200)]" />
          </div>
        </button>
      </div>
      {open && (
        <div className="md:hidden mx-auto mt-2 w-[min(1200px,94%)] glass p-4 flex flex-col gap-3">
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="font-display text-sm tracking-widest text-muted-foreground hover:text-[oklch(0.88_0.18_200)]">{l.label.toUpperCase()}</a>
          ))}
        </div>
      )}
    </header>
  );
}
