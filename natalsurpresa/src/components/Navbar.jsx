
import { Gift } from 'lucide-react'

export default function Navbar() {
  return (
    <header className="flex items-center justify-between px-5 py-4 md:px-10">
      <a href="#" className="flex items-center gap-2 text-2xl font-extrabold text-white">
        <Gift className="text-gold" size={32} />
        <span>
          Natal<span className="text-gold">Surpresa</span>
        </span>
      </a>

      <nav className="hidden md:flex items-center gap-8 text-white font-semibold">
        <a href="#" className="bg-red-600 px-4 py-2 rounded-full">Início</a>
        <a href="#como-funciona" className="hover:text-gold">Como Funciona</a>
        <a href="#recursos" className="hover:text-gold">Recursos</a>
        <a href="#sobre" className="hover:text-gold">Sobre</a>
      </nav>

      <button className="bg-green-800 border border-white/30 text-white font-semibold px-5 py-2 rounded-full hover:bg-green-700">
        Entrar
      </button>
    </header>
  )
}
