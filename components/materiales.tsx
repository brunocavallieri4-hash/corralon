import { materiales } from '@/lib/negocio'

export function Materiales() {
  return (
    <section id="materiales" className="scroll-mt-16 border-y border-border bg-card py-20 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 md:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="max-w-xl text-balance font-heading text-3xl font-extrabold uppercase md:text-4xl">
            Lo que vas a encontrar
          </h2>
          <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
            {'¿No ves lo que buscás? Consultanos igual: si no lo tenemos, lo conseguimos.'}
          </p>
        </div>
        <ul className="grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
          {materiales.map((m) => (
            <li key={m.nombre} className="flex flex-col gap-2 border-b border-r border-border p-6">
              <h3 className="text-xl font-bold">{m.nombre}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{m.detalle}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
