
export default function GiftBox({ className = '' }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="gbRed" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e11d2e" />
          <stop offset="1" stopColor="#a30f1c" />
        </linearGradient>
        <linearGradient id="gbGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd84d" />
          <stop offset="1" stopColor="#e0a000" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="192" rx="70" ry="6" fill="#000" opacity="0.25" />
      <rect x="30" y="92" width="140" height="96" rx="8" fill="url(#gbRed)" />
      <rect x="22" y="66" width="156" height="34" rx="8" fill="#c8141f" />
      <rect x="88" y="66" width="24" height="122" fill="url(#gbGold)" />
      <path d="M100 66 C70 20, 30 40, 60 64 C75 72, 92 68, 100 66Z" fill="url(#gbGold)" />
      <path d="M100 66 C130 20, 170 40, 140 64 C125 72, 108 68, 100 66Z" fill="url(#gbGold)" />
      <circle cx="100" cy="64" r="9" fill="#ffc400" />
    </svg>
  )
}
