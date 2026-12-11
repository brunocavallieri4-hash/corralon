import { CartaPresentacion } from '@/components/carta-presentacion'
import { Hero } from '@/components/hero'
import { Materiales } from '@/components/materiales'
import { Presupuesto } from '@/components/presupuesto'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <CartaPresentacion />
        <Materiales />
        <Presupuesto />
      </main>
      <SiteFooter />
    </>
  )
}
