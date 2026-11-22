
import { Play, Info, ShieldCheck, Zap, Users } from 'lucide-react'
import GiftBox from './art/GiftBox'
import Tree from './art/Tree'
import Star from './art/Star'
import Ornament from './art/Ornament'

export default function Hero() {
  return (
    <section className="grid md:grid-cols-2 items-center gap-8 px-5 pb-12 pt-6 md:px-10 md:pt-12 max-w-6xl mx-auto">
      <div className="text-center md:text-left">
        <h1 className="text-5xl md:text-7xl font-extrabold italic text-white leading-tight">
          Amigo Secreto de <span className="text-gold">Natal</span>
        </h1>

        <p className="mt-4 text-xl font-semibold text-white">
          Um presente. Um nome. Uma surpresa.
        </p>

        <p className="mt-4 text-white/80 max-w-md mx-auto md:mx-0">
          Crie o seu sorteio de Amigo Secreto de forma simples, rápida e totalmente
          online. Mesmo à distância, todos participam!
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <button className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-4 rounded-full shadow-lg w-full sm:w-auto">
            <Play size={20} fill="currentColor" />
            Criar Meu Sorteio
          </button>
          <a
            href="#como-funciona"
            className="flex items-center justify-center gap-2 border border-white/50 text-white font-semibold px-8 py-4 rounded-full hover:bg-white/10 w-full sm:w-auto"
          >
            <Info size={20} />
            Saber Mais
          </a>
        </div>

        <ul className="mt-8 flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-3 text-sm text-white/80">
          <li className="flex items-center gap-2">
            <ShieldCheck size={20} className="text-gold" />
            Seguro e Privado
          </li>
          <li className="flex items-center gap-2">
            <Zap size={20} className="text-gold" />
            Rápido e Fácil
          </li>
          <li className="flex items-center gap-2">
            <Users size={20} className="text-gold" />
            Família e Amigos
          </li>
        </ul>
      </div>

      {/* Quando tivermos as imagens 3D, troca-se só este bloco. */}
      <div className="relative flex items-center justify-center h-72 md:h-[28rem]">
        <div className="absolute w-64 h-64 md:w-96 md:h-96 rounded-full bg-gold/20 blur-3xl" />
        <Tree className="absolute left-0 bottom-0 w-28 md:w-44 opacity-95" />
        <GiftBox className="relative w-52 md:w-80 animate-float" />
        <Star className="absolute top-4 right-10 w-8 md:w-10 text-gold animate-twinkle" />
        <Star className="absolute top-20 left-14 w-5 text-gold animate-twinkle" />
        <Star className="absolute bottom-10 right-6 w-6 text-gold animate-twinkle" />
        <Ornament className="absolute top-0 right-24 w-8 md:w-10" />
        <Ornament className="absolute top-2 left-32 w-6 md:w-8" color="#f5b800" />
      </div>
    </section>
  )
}
