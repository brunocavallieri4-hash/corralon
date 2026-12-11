import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { negocio } from '@/lib/negocio'

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-ink text-ink-foreground">
      <Image
        src="/images/corralon-patio.png"
        alt="Patio del corralón con pallets de ladrillos, bolsas de cemento y pilas de arena"
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover opacity-45"
      />
      <div className="mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-end gap-8 px-4 pb-14 pt-24 md:px-6 md:pb-20">
        <p className="w-fit rounded-sm bg-primary px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary-foreground">
          Materiales para la construcción desde {negocio.desde}
        </p>
        <h1 className="max-w-4xl text-balance font-heading text-5xl font-black uppercase leading-none tracking-tight md:text-7xl">
          Todo lo que tu obra necesita, en un solo lugar
        </h1>
        <p className="max-w-2xl text-pretty text-lg leading-relaxed text-ink-foreground/85">
          Arena, cemento, ladrillos, hierros y todo para tu obra. Contanos qué necesitás y te pasamos el
          presupuesto sin compromiso, con entrega en tu domicilio.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href="#presupuesto"
            className="group flex items-center justify-center gap-2 rounded-sm bg-primary px-6 py-4 text-base font-bold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Pedir presupuesto
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
          <a
            href="#empresa"
            className="flex items-center justify-center rounded-sm border border-ink-foreground/40 px-6 py-4 text-base font-semibold transition-colors hover:border-ink-foreground"
          >
            Conocé la empresa
          </a>
        </div>
      </div>
    </section>
  )
}
