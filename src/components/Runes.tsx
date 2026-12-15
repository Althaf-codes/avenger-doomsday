/** Rotating arcane rings around the mask. Pure SVG, animated with CSS. */
export function Runes({ className = "" }: { className?: string }) {
  const text =
    "VICTOR VON DOOM ✦ MONARCH OF LATVERIA ✦ MASTER OF SCIENCE AND SORCERY ✦ THE MASK DOES NOT FORGIVE ✦ ";
  const ticks = Array.from({ length: 120 });
  return (
    <svg viewBox="0 0 600 600" className={className} aria-hidden="true">
      <defs>
        <path id="rune-path" d="M300,300 m-262,0 a262,262 0 1,1 524,0 a262,262 0 1,1 -524,0" />
        <path id="rune-path-2" d="M300,300 m-198,0 a198,198 0 1,1 396,0 a198,198 0 1,1 -396,0" />
        <radialGradient id="core" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#35e08d" stopOpacity="0.35" />
          <stop offset="0.5" stopColor="#35e08d" stopOpacity="0.08" />
          <stop offset="1" stopColor="#35e08d" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="300" cy="300" r="240" fill="url(#core)" className="animate-pulse-glow" />

      <g className="origin-center animate-spin-slow" style={{ transformBox: "fill-box" }}>
        <circle cx="300" cy="300" r="286" fill="none" stroke="#cfa95e" strokeOpacity="0.35" strokeWidth="0.8" />
        <text fill="#cfa95e" fillOpacity="0.75" fontSize="13" letterSpacing="5" style={{ fontFamily: "var(--font-engrave)" }}>
          <textPath href="#rune-path">{text + text}</textPath>
        </text>
        <circle cx="300" cy="300" r="244" fill="none" stroke="#cfa95e" strokeOpacity="0.3" strokeWidth="0.8" />
      </g>

      <g className="origin-center animate-spin-rev" style={{ transformBox: "fill-box" }}>
        {ticks.map((_, i) => (
          <line
            key={i}
            x1="300"
            y1={i % 10 === 0 ? 72 : 80}
            x2="300"
            y2="88"
            stroke={i % 10 === 0 ? "#35e08d" : "#93a69c"}
            strokeOpacity={i % 10 === 0 ? 0.9 : 0.35}
            strokeWidth={i % 10 === 0 ? 1.6 : 0.8}
            transform={`rotate(${i * 3} 300 300)`}
          />
        ))}
        <circle cx="300" cy="300" r="206" fill="none" stroke="#35e08d" strokeOpacity="0.25" strokeWidth="0.8" strokeDasharray="2 6" />
        <text fill="#35e08d" fillOpacity="0.5" fontSize="9" letterSpacing="7" style={{ fontFamily: "var(--font-mono)" }}>
          <textPath href="#rune-path-2">
            EARTH-616 · EARTH-828 · EARTH-10005 · EARTH-838 · THE SACRED TIMELINE · INCURSION IMMINENT · EARTH-616 · EARTH-828 · EARTH-10005 ·
          </textPath>
        </text>
      </g>

      <g className="origin-center animate-spin-slow" style={{ transformBox: "fill-box", animationDuration: "26s" }}>
        <polygon points="300,118 458,391 142,391" fill="none" stroke="#cfa95e" strokeOpacity="0.28" strokeWidth="0.8" />
        <polygon points="300,482 142,209 458,209" fill="none" stroke="#cfa95e" strokeOpacity="0.28" strokeWidth="0.8" />
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <circle key={a} cx="300" cy="118" r="3.5" fill="#f0d89c" transform={`rotate(${a} 300 300)`} />
        ))}
      </g>
    </svg>
  );
}
