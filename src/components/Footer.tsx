export function Footer() {
  return (
    <footer className="relative border-t border-[oklch(0.88_0.18_200/0.2)] py-10">
      <div className="absolute inset-x-0 top-0 h-px bg-grad-cyber opacity-60" />
      <div className="mx-auto flex w-[min(1200px,94%)] flex-col items-center justify-between gap-4 md:flex-row">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-[oklch(0.88_0.18_200)] shadow-neon animate-pulse" />
          <span className="font-display text-sm tracking-[0.3em] text-glow-cyan">TRON GAMING ZONE</span>
        </div>
        <div className="font-display text-[10px] tracking-[0.3em] text-muted-foreground">
          © {new Date().getFullYear()} · FAISALABAD · ALL RIGHTS DERESEZED
        </div>
      </div>
    </footer>
  );
}
