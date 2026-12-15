import { useId } from "react";

/** Original faceplate emblem: a hooded iron mask with glowing eye slits. */
export function Sigil({ className, glow = true }: { className?: string; glow?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 72 80" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`hood-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d3a2a" />
          <stop offset="1" stopColor="#07110b" />
        </linearGradient>
        <linearGradient id={`face-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e4e8e3" />
          <stop offset="0.45" stopColor="#8d9a93" />
          <stop offset="0.55" stopColor="#5f6d66" />
          <stop offset="1" stopColor="#b9c2bc" />
        </linearGradient>
        <filter id={`glow-${id}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        d="M36 1C56 1 70 15 70 35V60L60 78H12L2 60V35C2 15 16 1 36 1Z"
        fill={`url(#hood-${id})`}
        stroke="#c9a55c"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <path
        d="M36 10C50 10 58 18 58 30V46C58 58 48 67 36 72C24 67 14 58 14 46V30C14 18 22 10 36 10Z"
        fill={`url(#face-${id})`}
      />
      <path d="M18 29.5L36 33L54 29.5" fill="none" stroke="#2a332f" strokeWidth="1.4" />
      <path d="M36 36V51" stroke="#3b4641" strokeWidth="1.2" />
      <g filter={glow ? `url(#glow-${id})` : undefined} fill="#35e08d">
        <polygon points="20,35 32,37 32,40.5 21,38.6" />
        <polygon points="52,35 40,37 40,40.5 51,38.6" />
      </g>
      <g fill="#101814">
        <rect x="28.6" y="55" width="1.7" height="9" />
        <rect x="32.1" y="55" width="1.7" height="10" />
        <rect x="35.6" y="55" width="1.7" height="10.5" />
        <rect x="39.1" y="55" width="1.7" height="10" />
        <rect x="42.6" y="55" width="1.7" height="9" />
      </g>
    </svg>
  );
}
