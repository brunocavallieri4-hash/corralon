import { negocio } from '@/lib/negocio'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/20 bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <a href="#inicio" className="flex items-center gap-3">
          <span aria-hidden="true" className="flex size-9 items-center justify-center rounded-sm bg-primary font-heading text-lg font-black text-primary-foreground">
            SM
          </span>
          <span className="font-heading text-base font-extrabold uppercase tracking-wide md:text-lg">
            {negocio.nombre}
          </span>
        </a>
        <nav aria-label="Principal" className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 text-sm md:flex">
            <li><a href="#empresa" className="hover:text-primary">La empresa</a></li>
            <li><a href="#materiales" className="hover:text-primary">Materiales</a></li>
            <li><a href="#contacto" className="hover:text-primary">Contacto</a></li>
          </ul>
          <a
            href="#presupuesto"
            className="rounded-sm bg-primary px-4 py-2 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Pedir presupuesto
          </a>
        </nav>
      </div>
    </header>
  )
}
