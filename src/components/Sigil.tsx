import { useId } from "react";

/** Original emblem: a hooded, riveted iron faceplate with glowing eye slits. */
export function Sigil({ className, glow = true }: { className?: string; glow?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 72 80" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`hood-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f4330" />
          <stop offset="0.6" stopColor="#0c1d14" />
          <stop offset="1" stopColor="#040a07" />
        </linearGradient>
        <radialGradient id={`shade-${id}`} cx="0.5" cy="0.45" r="0.55">
          <stop offset="0.6" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.85" />
        </radialGradient>
        <linearGradient id={`face-${id}`} x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0" stopColor="#59655f" />
          <stop offset="0.3" stopColor="#c9d0cb" />
          <stop offset="0.5" stopColor="#eef1ed" />
          <stop offset="0.7" stopColor="#a9b3ad" />
          <stop offset="1" stopColor="#47524c" />
        </linearGradient>
        <filter id={`glow-${id}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* hood */}
      <path d="M36 1C57 1 70 17 70 38V62L60 79H12L2 62V38C2 17 15 1 36 1Z" fill={`url(#hood-${id})`} />
      <path d="M36 1C57 1 70 17 70 38V62L60 79H12L2 62V38C2 17 15 1 36 1Z" fill="none" stroke="#c9a55c" strokeOpacity="0.6" strokeWidth="1" />
      <path d="M36 6C52 6 63 19 63 37V61" fill="none" stroke="#35e08d" strokeOpacity="0.12" strokeWidth="1" />
      <path d="M36 9C52 9 61 21 61 36V64L52 76H20L11 64V36C11 21 20 9 36 9Z" fill={`url(#shade-${id})`} />

      {/* faceplate */}
      <path d="M36 13C48 13 55 20 55 30V47L50 60L41 70H31L22 60L17 47V30C17 20 24 13 36 13Z" fill={`url(#face-${id})`} />
      {/* brow ridge */}
      <path d="M19 31.5L36 34.5L53 31.5" fill="none" stroke="#2b3430" strokeWidth="1.6" strokeLinejoin="round" />
      {/* cheek seams */}
      <path d="M21 45L29 49M51 45L43 49" stroke="#3f4a44" strokeWidth="1" />
      {/* nose ridge */}
      <path d="M36 37V52" stroke="#56625b" strokeWidth="1.3" />
      {/* eyes */}
      <g filter={glow ? `url(#glow-${id})` : undefined} fill="#35e08d">
        <polygon points="21,36.5 32.5,38.5 32.5,41.3 22.5,40" />
        <polygon points="51,36.5 39.5,38.5 39.5,41.3 49.5,40" />
      </g>
      {/* mouth grille */}
      <path d="M29 57.5H43" stroke="#1a221e" strokeWidth="1.8" strokeLinecap="round" />
      <g stroke="#1a221e" strokeWidth="1.2">
        <path d="M31.5 58V64M34.5 58V65.5M37.5 58V65.5M40.5 58V64" />
      </g>
      {/* rivets */}
      <g fill="#2d3732">
        <circle cx="20" cy="30" r="0.9" />
        <circle cx="52" cy="30" r="0.9" />
        <circle cx="22" cy="54" r="0.9" />
        <circle cx="50" cy="54" r="0.9" />
      </g>
    </svg>
  );
}
