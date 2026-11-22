
import { CalendarPlus, Share2, Shuffle, Gift } from 'lucide-react'

const steps = [
  { icon: CalendarPlus, title: 'Crie o evento', text: 'Defina o nome, a data da troca e o orçamento sugerido.' },
  { icon: Share2, title: 'Convide todos', text: 'Partilhe o link no WhatsApp e cada pessoa entra em segundos.' },
  { icon: Shuffle, title: 'Faça o sorteio', text: 'Com um toque, cada participante recebe o seu Amigo Secreto.' },
  { icon: Gift, title: 'Viva a revelação', text: 'Cada um abre o seu presente no telemóvel e descobre o nome.' },
]

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-cream px-5 py-16 md:px-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold text-green-900 text-center">
          Como Funciona
        </h2>
        <p className="mt-3 text-center text-green-950/70">
          Quatro passos simples, sem papéis nem confusões.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.title} className="bg-white rounded-2xl p-6 shadow-md text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white">
                <s.icon size={28} />
              </div>
              <p className="mt-4 text-sm font-bold text-gold">Passo {i + 1}</p>
              <h3 className="mt-1 text-lg font-bold text-green-900">{s.title}</h3>
              <p className="mt-2 text-sm text-green-950/70">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
