import { fragmentOn } from "basehub"
import { avatarFragment } from "../../../lib/basehub/fragments"
import { TrackedButtonLink } from "../../../components/tracked-button"
import type { GeneralEvents } from "../../../lib/basehub/fragments"

export const heroFragment = fragmentOn("HeroComponent", {
  _analyticsKey: true,
  customerSatisfactionBanner: {
    text: true,
    avatars: {
      items: {
        _id: true,
        avatar: avatarFragment,
      },
    },
  },
  title: true,
  subtitle: true,
  actions: {
    _id: true,
    href: true,
    label: true,
    type: true,
  },
})
type Hero = fragmentOn.infer<typeof heroFragment>

export function Hero(hero: Hero & { eventsKey: GeneralEvents["ingestKey"] }) {
  return (
    <section className="relative min-h-[calc(630px-var(--header-height))] overflow-hidden pb-10">
      <div className="absolute left-0 top-0 z-0 grid h-full w-full grid-cols-[clamp(28px,10vw,120px)_auto_clamp(28px,10vw,120px)] border-b border-[--border] dark:border-[--dark-border]">
        {/* Decorations */}
        <div className="col-span-1 flex h-full items-center justify-center" />
        <div className="col-span-1 flex h-full items-center justify-center border-x border-[--border] dark:border-[--dark-border]" />
        <div className="col-span-1 flex h-full items-center justify-center" />
      </div>
      {/* Background gradients */}
      <figure className="pointer-events-none absolute -bottom-[70%] left-1/2 z-0 block aspect-square w-[520px] -translate-x-1/2 rounded-full bg-[--accent-500-40] blur-[200px]" />
      <figure className="pointer-events-none absolute left-[4vw] top-[64px] z-20 hidden aspect-square w-[32vw] rounded-full bg-[--surface-primary] opacity-50 blur-[100px] dark:bg-[--dark-surface-primary] md:block" />
      <figure className="pointer-events-none absolute bottom-[-50px] right-[7vw] z-20 hidden aspect-square w-[30vw] rounded-full bg-[--surface-primary] opacity-50 blur-[100px] dark:bg-[--dark-surface-primary] md:block" />

      <div className="relative z-10 flex flex-col divide-y divide-[--border] pt-[35px] dark:divide-[--dark-border]">
        <div className="flex flex-col items-center justify-end">
          <div className="flex items-center gap-2 !border !border-b-0 border-[--border] px-4 py-2 dark:border-[--dark-border]">
            <div className="flex items-center gap-2">
              <div className="flex size-6 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400">
                <div className="size-2 rounded-full bg-current"></div>
              </div>
              <span className="text-sm font-medium text-green-600 dark:text-green-400">🤖</span>
            </div>
            <p className="text-sm tracking-tight text-[--text-tertiary] dark:text-[--dark-text-tertiary]">
              El 77% de las empresas ya implementan automatización inteligente
            </p>
          </div>
        </div>
        <div>
          <div className="mx-auto flex min-h-[288px] max-w-[80vw] shrink-0 flex-col items-center justify-center gap-2 px-2 py-4 sm:px-16 lg:px-24">
            <h1 className="!max-w-screen-lg text-pretty text-center text-[clamp(32px,7vw,64px)] font-medium leading-none tracking-[-1.44px] text-[--text-primary] dark:text-[--dark-text-primary] md:tracking-[-2.16px]">
              Transforma tu Organización con{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Agentes Inteligentes
              </span>
            </h1>
            <h2 className="text-md max-w-2xl text-pretty text-center text-[--text-tertiary] dark:text-[--dark-text-tertiary] md:text-lg">
              Redust diseña agentes inteligentes a medida que eliminan cuellos de botella en procesos repetitivos, 
              liberando a tu equipo para actividades estratégicas de alto valor.
            </h2>
          </div>
        </div>

        {/* Stats section */}
        <div className="flex items-center justify-center px-8 py-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 max-w-2xl w-full">
            <div className="text-center">
              <div className="text-3xl font-bold text-[--text-primary] dark:text-[--dark-text-primary]">95%</div>
              <div className="text-sm text-[--text-secondary] dark:text-[--dark-text-secondary]">
                Reducción en tareas repetitivas
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[--text-primary] dark:text-[--dark-text-primary]">3x</div>
              <div className="text-sm text-[--text-secondary] dark:text-[--dark-text-secondary]">
                Retorno de inversión promedio
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[--text-primary] dark:text-[--dark-text-primary]">24/7</div>
              <div className="text-sm text-[--text-secondary] dark:text-[--dark-text-secondary]">
                Operación continua sin descanso
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-start justify-center px-8 sm:px-24">
          <div className="flex w-full max-w-[80vw] flex-col items-center justify-start md:!max-w-[392px]">
            <TrackedButtonLink
              analyticsKey={hero.eventsKey}
              className="!h-14 flex w-full flex-col items-center justify-center rounded-none !text-base bg-blue-600 text-white hover:bg-blue-700"
              href="#contacto"
              intent="primary"
              name="cta_click"
            >
              Solicitar Demo Personalizada
            </TrackedButtonLink>
            <TrackedButtonLink
              analyticsKey={hero.eventsKey}
              className="max-w-sm:!border-x-0 flex w-full !h-14 !border-x !border-y-0 border-[--border] !bg-transparent backdrop-blur-xl transition-colors duration-150 hover:!bg-black/5 dark:border-[--dark-border] dark:hover:!bg-white/5 flex-col items-center justify-center rounded-none !text-base"
              href="#calcular-roi"
              intent="secondary"
              name="cta_click"
            >
              Calcular mi ROI
            </TrackedButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
