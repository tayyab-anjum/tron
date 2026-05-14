export function Particles({ count = 30 }: { count?: number }) {
  const items = Array.from({ length: count });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((_, i) => {
        const size = 2 + Math.random() * 4;
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const delay = Math.random() * 8;
        const dur = 6 + Math.random() * 8;
        const magenta = i % 5 === 0;
        return (
          <span
            key={i}
            className="absolute rounded-full animate-drift"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: size,
              height: size,
              background: magenta ? "oklch(0.70 0.28 330)" : "oklch(0.88 0.18 200)",
              boxShadow: `0 0 ${size * 4}px ${magenta ? "oklch(0.70 0.28 330)" : "oklch(0.88 0.18 200)"}`,
              animationDelay: `${delay}s`,
              animationDuration: `${dur}s`,
              opacity: 0.7,
            }}
          />
        );
      })}
    </div>
  );
}
