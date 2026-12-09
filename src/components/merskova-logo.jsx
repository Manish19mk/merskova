
export function MerskovaMark({ className = "h-10 w-10" }) {
  return (
    <svg
      viewBox="0 0 120 110"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="MERSKOVA symbol"
    >
      <defs>
        <linearGradient id="merskova-gradient" x1="0" y1="0" x2="120" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#1261E8" />
          <stop offset="0.25" stopColor="#08B978" />
          <stop offset="0.57" stopColor="#FF9D00" />
          <stop offset="0.82" stopColor="#8B20E8" />
          <stop offset="1" stopColor="#8B20E8" />
        </linearGradient>
      </defs>

      <path
        d="M7 100 L27 25 Q32 8 43 24 L60 52 L79 22 Q88 7 98 26 L115 100 L91 100 L81 57 L69 81 Q61 96 52 81 L37 56 L30 100 Z"
        fill="url(#merskova-gradient)"
      />
    </svg>
  );
}

export function MerskovaLogo({
  variant = "compact",
  className = "",
}) {
  if (variant === "full") {
    return (
      <div className={`flex items-center gap-4 ${className}`}>
        <MerskovaMark className="h-16 w-16 shrink-0 sm:h-20 sm:w-20" />

        <div className="border-l border-brand-navy/30 pl-4">
          <div className="text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl">
            MERSKOVA
          </div>
          <div className="mt-1 text-[10px] font-semibold tracking-[0.35em] text-brand-slate sm:text-xs">
            DIGITAL ECOSYSTEM
          </div>
          <div className="mt-2 text-xs text-brand-slate sm:text-sm">
            Independent Products. One Unified Ecosystem.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <MerskovaMark className="h-9 w-9 shrink-0" />
      <span className="text-base font-extrabold tracking-tight text-foreground">
        MERSKOVA
      </span>
    </div>
  );
}
