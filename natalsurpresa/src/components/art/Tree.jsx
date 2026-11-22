
export default function Tree({ className = '' }) {
  return (
    <svg viewBox="0 0 200 240" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="trGreen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f8f4e" />
          <stop offset="1" stopColor="#14532d" />
        </linearGradient>
      </defs>
      <rect x="88" y="200" width="24" height="34" rx="3" fill="#7a4a21" />
      <polygon points="100,60 30,130 170,130" fill="url(#trGreen)" />
      <polygon points="100,95 20,170 180,170" fill="url(#trGreen)" />
      <polygon points="100,130 10,210 190,210" fill="url(#trGreen)" />
      <polygon points="100,8 106,26 125,26 110,37 116,55 100,44 84,55 90,37 75,26 94,26" fill="#f5b800" />
      <circle cx="80" cy="120" r="6" fill="#e11d2e" />
      <circle cx="122" cy="150" r="6" fill="#f5b800" />
      <circle cx="70" cy="180" r="6" fill="#f5b800" />
      <circle cx="140" cy="192" r="6" fill="#e11d2e" />
      <circle cx="102" cy="100" r="5" fill="#fff" opacity="0.9" />
    </svg>
  )
}
