import { fragmentOn } from "basehub"
import { avatarFragment } from "../../../lib/basehub/fragments"
import { TrackedButtonLink } from "../../../components/tracked-button"
import type { GeneralEvents } from "../../../lib/basehub/fragments"
import { RotatingText } from "../../../components/rotating-text"
import { CountUp } from "../../../components/count-up"
import { useMemo } from "react"
import { NoiseOverlay } from "../../../components/noise-overlay"
import { SilkBG } from "../../../components/silk-bg"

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
  // naive locale pick from browser
  let locale = "en" as "en" | "es" | "fr"
  if (typeof navigator !== "undefined") {
    const lang = navigator.language.toLowerCase()
    if (lang.startsWith("es")) locale = "es"
    else if (lang.startsWith("fr")) locale = "fr"
  }

  const copy = useMemo(() => {
    const dict = {
      en: {
        titlePrefix: "Transform your organization with",
        subtitle:
          "Redust designs tailored intelligent agents that remove bottlenecks in repetitive workflows, freeing your team for high‑value strategic work.",
        cta1: "Request a Personalized Demo",
        cta2: "Calculate my ROI",
        stats: {
          s1: "Reduction in repetitive tasks",
          s2: "Average return on investment",
          s3: "Continuous operation without rest",
        },
      },
      es: {
        titlePrefix: "Transforma tu Organización con",
        subtitle:
          "Redust diseña agentes inteligentes a medida que eliminan cuellos de botella en procesos repetitivos, liberando a tu equipo para actividades estratégicas de alto valor.",
        cta1: "Solicitar Demo Personalizada",
        cta2: "Calcular mi ROI",
        stats: {
          s1: "Reducción en tareas repetitivas",
          s2: "Retorno de inversión promedio",
          s3: "Operación continua sin descanso",
        },
      },
      fr: {
        titlePrefix: "Transformez votre organisation avec",
        subtitle:
          "Redust conçoit des agents intelligents sur mesure qui éliminent les goulots d'étranglement des processus répétitifs, libérant votre équipe pour des tâches à forte valeur ajoutée.",
        cta1: "Demander une démo personnalisée",
        cta2: "Calculer mon ROI",
        stats: {
          s1: "Réduction des tâches répétitives",
          s2: "Retour sur investissement moyen",
          s3: "Fonctionnement continu 24/7",
        },
      },
    } as const
    return dict[locale]
  }, [locale])
  return (
    <section className="relative min-h-[calc(630px-var(--header-height))] overflow-hidden pb-10">
      <div className="absolute left-0 top-0 z-0 grid h-full w-full grid-cols-[clamp(28px,10vw,120px)_auto_clamp(28px,10vw,120px)] border-b border-[--border] dark:border-[--dark-border]">
        {/* Decorations */}
        <div className="col-span-1 flex h-full items-center justify-center" />
        <div className="col-span-1 flex h-full items-center justify-center border-x border-[--border] dark:border-[--dark-border]" />
        <div className="col-span-1 flex h-full items-center justify-center" />
      </div>
      {/* Silk Background (gray/white) */}
      <SilkBG />

      <div className="relative z-10 flex flex-col divide-y divide-[--border] pt-[35px] dark:divide-[--dark-border]">
        <div className="flex flex-col items-center justify-end">
          <div className="flex items-center gap-2 !border !border-b-0 border-[--border] px-4 py-2 dark:border-[--dark-border]">

          </div>
        </div>
        <div>
          <div className="mx-auto flex min-h-[288px] max-w-[80vw] flex-col items-center justify-center gap-3 px-2 py-6 sm:px-16 lg:px-24">
            <h1 className="!max-w-screen-lg text-pretty text-center text-[clamp(32px,7vw,64px)] font-medium leading-none tracking-[-1.44px] text-[--text-primary] dark:text-[--dark-text-primary] md:tracking-[-2.16px]">
              {copy.titlePrefix}{" "}
              <span className="bg-gradient-to-r from-[#D946EF] to-[#A21CAF] bg-clip-text text-transparent">
                Agentes Inteligentes
              </span>
            </h1>
            <h2 className="text-md max-w-2xl text-pretty text-center text-[--text-tertiary] dark:text-[--dark-text-tertiary] md:text-lg">
              {copy.subtitle}
            </h2>
            {/* Rotating action words */}
            <div className="pt-2">
              <RotatingText
                prefix={"Let's:"}
                words={[
                  "automate",
                  "orchestrate",
                  "optimize",
                  "integrate",
                  "personalize",
                  "scale",
                ]}
                intervalMs={1400}
                colorHex="#D946EF"
              />
            </div>
          </div>
        </div>

        {/* Stats section */}
        <div className="relative flex items-center justify-center px-8 py-8">
          <NoiseOverlay className="pointer-events-none absolute inset-0" opacity={0.06} />
          <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-3 max-w-2xl w-full">
            <div className="text-center">
              <CountUp end={95} suffix="%" className="text-3xl font-bold text-[--text-primary] dark:text-[--dark-text-primary]" />
              <div className="text-sm text-[--text-secondary] dark:text-[--dark-text-secondary]">{copy.stats.s1}</div>
            </div>
            <div className="text-center">
              <CountUp end={3} suffix="x" className="text-3xl font-bold text-[--text-primary] dark:text-[--dark-text-primary]" />
              <div className="text-sm text-[--text-secondary] dark:text-[--dark-text-secondary]">{copy.stats.s2}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[--text-primary] dark:text-[--dark-text-primary]">24/7</div>
              <div className="text-sm text-[--text-secondary] dark:text-[--dark-text-secondary]">{copy.stats.s3}</div>
            </div>
          </div>
        </div>

        <div className="flex items-start justify-center px-8 sm:px-24">
          <div className="flex w-full max-w-[80vw] flex-col items-center justify-start md:!max-w-[392px]">
            <TrackedButtonLink
              analyticsKey={hero.eventsKey}
              className="!h-14 flex w-full flex-col items-center justify-center rounded-none !text-base bg-[#D946EF] text-white hover:bg-[#C026D3]"
              href="#contacto"
              intent="primary"
              name="cta_click"
            >
              {copy.cta1}
            </TrackedButtonLink>
            <TrackedButtonLink
              analyticsKey={hero.eventsKey}
              className="max-w-sm:!border-x-0 flex w-full !h-14 !border-x !border-y-0 border-[--border] !bg-transparent backdrop-blur-xl transition-colors duration-150 hover:!bg-black/5 dark:border-[--dark-border] dark:hover:!bg-white/5 flex-col items-center justify-center rounded-none !text-base"
              href="#calcular-roi"
              intent="secondary"
              name="cta_click"
            >
              {copy.cta2}
            </TrackedButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
