import { PresupuestoForm } from '@/components/presupuesto-form'

const pasos = [
  'Completá el formulario con lo que necesitás.',
  'Se abre WhatsApp con tu pedido listo para enviar.',
  'Te respondemos con el presupuesto y coordinamos la entrega.',
]

export function Presupuesto() {
  return (
    <section id="presupuesto" className="scroll-mt-16 bg-primary py-20 text-primary-foreground md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-5 md:px-6">
        <div className="flex flex-col gap-8 md:col-span-2">
          <h2 className="text-balance font-heading text-4xl font-black uppercase leading-none md:text-5xl">
            Pedí tu presupuesto
          </h2>
          <p className="text-pretty text-lg leading-relaxed">
            Sin vueltas y sin compromiso. Contanos qué vas a hacer y te armamos el presupuesto.
          </p>
          <ol className="flex flex-col gap-4">
            {pasos.map((paso, i) => (
              <li key={paso} className="flex items-start gap-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-sm bg-ink font-heading font-bold text-ink-foreground">
                  {i + 1}
                </span>
                <span className="pt-1 leading-relaxed">{paso}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="md:col-span-3">
          <PresupuestoForm />
        </div>
      </div>
    </section>
  )
}
