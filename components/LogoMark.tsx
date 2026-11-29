import { useId } from "react";

/** Arrdas monogram: an "A" whose crossbar extends into a forward arrow, on a glossy gradient tile. */
export default function LogoMark({ size = 42, className }: { size?: number; className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Arrdas logo">
      <defs>
        <linearGradient id={`bg${id}`} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ff7a45" />
          <stop offset=".48" stopColor="#ff3d8b" />
          <stop offset="1" stopColor="#6d4dff" />
        </linearGradient>
        <radialGradient id={`gl${id}`} cx="14" cy="8" r="46" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".55" stopColor="#fff" stopOpacity=".08" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`gf${id}`} x1="0" y1="12" x2="0" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#ffe9f2" />
        </linearGradient>
        <filter id={`sh${id}`} x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="2.2" stdDeviation="1.8" floodColor="#3a0f4a" floodOpacity=".45" />
        </filter>
      </defs>
      <rect width="64" height="64" rx="17" fill={`url(#bg${id})`} />
      <rect width="64" height="64" rx="17" fill={`url(#gl${id})`} />
      <rect x=".75" y=".75" width="62.5" height="62.5" rx="16.3" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1.5" />
      <g filter={`url(#sh${id})`}>
        <path d="M11 51 L27.5 13 H34.5 L44.2 35.4 H37.4 L31 20.5 L18 51 Z" fill={`url(#gf${id})`} />
        <path d="M22.5 40.5 H50.5 M45 35 L50.5 40.5 L45 46" stroke={`url(#gf${id})`} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M46.4 45.6 L48.6 51 H41.6 L39.4 45.6 Z" fill={`url(#gf${id})`} />
      </g>
    </svg>
  );
}
