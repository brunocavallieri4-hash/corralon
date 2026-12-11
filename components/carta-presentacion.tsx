import Image from 'next/image'
import { negocio } from '@/lib/negocio'

const compromisos = [
  { titulo: 'Entrega en obra', texto: 'Llevamos los materiales con camión propio, en el día o a coordinar.' },
  { titulo: 'Asesoramiento', texto: 'Te ayudamos a calcular cantidades para que no te sobre ni te falte.' },
  { titulo: 'Particulares y constructores', texto: 'Desde una reforma chica hasta obras completas, con cuenta corriente.' },
]

export function CartaPresentacion() {
  return (
    <section id="empresa" className="scroll-mt-16 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-2 md:items-center md:px-6">
        <div className="flex flex-col gap-6">
          <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Carta de presentación</h2>
          <p className="text-balance font-heading text-3xl font-extrabold leading-tight md:text-4xl">
            Somos un corralón familiar que acompaña cada obra del barrio desde hace más de 30 años.
          </p>
          <div className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground">
            <p>
              En {negocio.nombre} empezamos en {negocio.desde} con un camión y un patio de arena. Hoy
              abastecemos a familias que construyen su casa, a albañiles y a empresas constructoras, siempre con
              la misma idea: precio justo, materiales de calidad y la palabra cumplida.
            </p>
            <p>
              Conocemos a nuestros clientes por su nombre y sabemos que en una obra los tiempos importan. Por eso
              respondemos rápido cada consulta y coordinamos la entrega para que el material llegue cuando lo
              necesitás.
            </p>
          </div>
          <p className="font-heading text-lg font-bold">— La familia de {negocio.nombre}</p>
        </div>
        <div className="flex flex-col gap-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src="/images/corralon-mostrador.png"
              alt="Empleado del corralón cargando bolsas de cemento en el camión de reparto"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <ul className="grid gap-4 sm:grid-cols-3">
            {compromisos.map((c) => (
              <li key={c.titulo} className="flex flex-col gap-1 border-t-4 border-primary pt-3">
                <h3 className="text-base font-bold">{c.titulo}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{c.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
