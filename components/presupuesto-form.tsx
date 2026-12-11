'use client'

import { useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'
import { negocio } from '@/lib/negocio'

const tiposCliente = ['Particular', 'Albañil / contratista', 'Empresa constructora', 'Otro']

const inputClass =
  'w-full rounded-sm border border-input bg-card px-3 py-3 text-base text-foreground placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary'

export function PresupuestoForm() {
  const [error, setError] = useState<string | null>(null)
  const [enviado, setEnviado] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const get = (k: string) => String(data.get(k) ?? '').trim()

    const nombre = get('nombre')
    const telefono = get('telefono')
    const pedido = get('pedido')

    if (!nombre || !telefono || !pedido) {
      setError('Completá tu nombre, teléfono y qué materiales necesitás.')
      return
    }
    setError(null)

    const mensaje = [
      `Hola ${negocio.nombre}, quiero pedir un presupuesto.`,
      `Nombre: ${nombre}`,
      `Teléfono: ${telefono}`,
      `Tipo de cliente: ${get('tipo')}`,
      get('localidad') && `Localidad de entrega: ${get('localidad')}`,
      `Entrega: ${get('entrega')}`,
      `Materiales: ${pedido}`,
    ]
      .filter(Boolean)
      .join('\n')

    window.open(`https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(mensaje)}`, '_blank', 'noopener,noreferrer')
    setEnviado(true)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 rounded-sm bg-background p-6 text-foreground md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="nombre" className="text-sm font-semibold">Nombre y apellido *</label>
          <input id="nombre" name="nombre" required maxLength={80} autoComplete="name" className={inputClass} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="telefono" className="text-sm font-semibold">Teléfono / WhatsApp *</label>
          <input id="telefono" name="telefono" type="tel" required maxLength={30} autoComplete="tel" className={inputClass} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="tipo" className="text-sm font-semibold">Sos...</label>
          <select id="tipo" name="tipo" defaultValue={tiposCliente[0]} className={inputClass}>
            {tiposCliente.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="localidad" className="text-sm font-semibold">Localidad de la obra</label>
          <input id="localidad" name="localidad" maxLength={80} autoComplete="address-level2" className={inputClass} />
        </div>
      </div>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-sm font-semibold">¿Cómo lo querés?</legend>
        <div className="flex flex-wrap gap-3">
          {['Envío a obra', 'Retiro en el corralón'].map((op, i) => (
            <label key={op} className="flex cursor-pointer items-center gap-2 rounded-sm border border-input bg-card px-4 py-2 text-sm has-[:checked]:border-ink has-[:checked]:bg-primary has-[:checked]:font-semibold">
              <input type="radio" name="entrega" value={op} defaultChecked={i === 0} className="accent-ink" />
              {op}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-2">
        <label htmlFor="pedido" className="text-sm font-semibold">¿Qué materiales necesitás? *</label>
        <textarea
          id="pedido"
          name="pedido"
          required
          rows={5}
          maxLength={1000}
          placeholder="Ej: 2 m³ de arena, 10 bolsas de cemento, 500 ladrillos huecos del 12"
          className={inputClass}
        />
      </div>

      {error && (
        <p role="alert" className="rounded-sm border border-destructive/40 px-3 py-2 text-sm font-medium text-destructive">
          {error}
        </p>
      )}
      {enviado && !error && (
        <p role="status" className="rounded-sm border border-ink/30 bg-card px-3 py-2 text-sm">
          {'¡Listo! Se abrió WhatsApp con tu pedido. Solo tenés que tocar enviar y te respondemos a la brevedad.'}
        </p>
      )}

      <button
        type="submit"
        className="flex items-center justify-center gap-2 rounded-sm bg-ink px-6 py-4 text-base font-bold text-ink-foreground transition-colors hover:bg-ink/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <Send className="size-5" aria-hidden="true" />
        Enviar pedido por WhatsApp
      </button>
      <p className="text-xs leading-relaxed text-muted-foreground">
        Al enviar se abre WhatsApp con tu consulta armada. El presupuesto es sin compromiso.
      </p>
    </form>
  )
}
