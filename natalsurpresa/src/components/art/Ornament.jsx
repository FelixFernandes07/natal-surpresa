
export default function Ornament({ className = '', color = '#e11d2e' }) {
  return (
    <svg viewBox="0 0 40 56" className={className} aria-hidden="true">
      <line x1="20" y1="0" x2="20" y2="10" stroke="#f5b800" strokeWidth="1.5" />
      <rect x="15" y="9" width="10" height="6" rx="1.5" fill="#f5b800" />
      <circle cx="20" cy="35" r="19" fill={color} />
      <ellipse cx="13" cy="28" rx="5" ry="8" fill="#fff" opacity="0.3" />
    </svg>
  )
}
