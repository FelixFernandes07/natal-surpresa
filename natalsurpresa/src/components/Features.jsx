
import { Lock, Smartphone, Sparkles, ListChecks } from 'lucide-react'

const features = [
  { icon: Lock, title: 'Resultado privado', text: 'Cada pessoa vê só o seu amigo secreto, num link único e seguro.' },
  { icon: Smartphone, title: 'Feito para telemóvel', text: 'Abre direto do WhatsApp, rápido e fácil em qualquer aparelho.' },
  { icon: Sparkles, title: 'Revelação especial', text: 'Uma animação com caixa de presente, brilho e confetes.' },
  { icon: ListChecks, title: 'Lista de desejos', text: 'Cada um deixa dicas para quem o sorteou acertar no presente.' },
]

export default function Features() {
  return (
    <section id="recursos" className="px-5 py-16 md:px-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white text-center">
          Tudo o que precisa para um Natal sem falhas
        </h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {features.map((f) => (
            <div key={f.title} className="flex gap-4 rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold/20 text-gold">
                <f.icon size={26} />
              </div>
              <div>
                <h3 className="font-bold text-white">{f.title}</h3>
                <p className="mt-1 text-sm text-white/70">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
