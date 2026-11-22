
import { Gift } from 'lucide-react'

export default function Footer() {
  return (
    <footer id="sobre" className="px-5 py-10 text-center text-white/70">
      <div className="flex items-center justify-center gap-2 text-xl font-extrabold text-white">
        <Gift className="text-gold" size={26} />
        Natal<span className="text-gold">Surpresa</span>
      </div>
      <p className="mt-2 text-sm">Um presente. Um nome. Uma surpresa.</p>
      <p className="mt-4 text-xs">© 2026 NatalSurpresa. Feito com carinho em Angola.</p>
    </footer>
  )
}
