import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { negocio } from '@/lib/negocio'

export function SiteFooter() {
  return (
    <footer id="contacto" className="scroll-mt-16 bg-ink py-16 text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-3 md:px-6">
        <div className="flex flex-col gap-3">
          <p className="font-heading text-2xl font-extrabold uppercase">{negocio.nombre}</p>
          <p className="leading-relaxed text-ink-foreground/75">Materiales para la construcción desde {negocio.desde}.</p>
        </div>
        <address className="flex flex-col gap-3 not-italic">
          <h2 className="text-sm font-bold uppercase tracking-widest text-primary">Contacto</h2>
          <a href={`https://wa.me/${negocio.whatsapp}`} className="flex items-center gap-2 hover:text-primary">
            <Phone className="size-4" aria-hidden="true" /> {negocio.telefonoVisible}
          </a>
          <a href={`mailto:${negocio.email}`} className="flex items-center gap-2 hover:text-primary">
            <Mail className="size-4" aria-hidden="true" /> {negocio.email}
          </a>
          <p className="flex items-center gap-2">
            <MapPin className="size-4" aria-hidden="true" /> {negocio.direccion}
          </p>
        </address>
        <div className="flex flex-col gap-3">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary">
            <Clock className="size-4" aria-hidden="true" /> Horarios
          </h2>
          <dl className="flex flex-col gap-2">
            {negocio.horarios.map((h) => (
              <div key={h.dias} className="flex justify-between gap-4 border-b border-ink-foreground/15 pb-2">
                <dt>{h.dias}</dt>
                <dd className="font-semibold">{h.horas}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-6xl px-4 text-sm text-ink-foreground/60 md:px-6">
        © {new Date().getFullYear()} {negocio.nombre}. Todos los derechos reservados.
      </p>
    </footer>
  )
}
