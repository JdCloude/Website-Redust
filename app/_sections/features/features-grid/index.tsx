import { Heading } from "../../../../common/heading"
import { Section } from "../../../../common/section-wrapper"
import { fragmentOn } from "basehub"
import { buttonFragment, headingFragment } from "../../../../lib/basehub/fragments"
import { TrackedButtonLink } from "../../../../components/tracked-button"
import type { GeneralEvents } from "../../../../lib/basehub/fragments"
import { Brain, Target, TrendingUp, Users, Zap, Shield, Bot, Cpu, Database, MessageSquare, Workflow, BarChart3 } from "lucide-react"

export const featuresGridFragment = fragmentOn("FeaturesGridComponent", {
  _analyticsKey: true,
  featuresGridList: {
    items: {
      _id: true,
      _title: true,
      description: true,
      icon: {
        alt: true,
        url: true,
      },
    },
  },
  heading: headingFragment,
  actions: buttonFragment,
})

type FeaturesGrid = fragmentOn.infer<typeof featuresGridFragment>

export function FeaturesGrid({
  heading,
  featuresGridList,
  actions,
  eventsKey,
}: FeaturesGrid & { eventsKey: GeneralEvents["ingestKey"] }) {
  const redustFeatures = [
    {
      _id: "1",
      _title: "Ejecución Autónoma 24/7",
      description:
        "Nuestros agentes operan continuamente, asegurando que tus procesos nunca se detengan. Se encargan de las tareas repetitivas para que tu equipo pueda enfocarse en la innovación.",
      icon: Bot,
      checklist: [
        "Ejecución de tareas sin supervisión humana",
        "Integración nativa con tus sistemas (CRM, ERP, etc.)",
        "Toma de decisiones basada en reglas predefinidas"
      ]
    },
    {
      _id: "2",
      _title: "IA Conversacional Avanzada",
      description:
        "Agentes que entienden y procesan lenguaje natural para interactuar con clientes y empleados de forma fluida y contextual.",
      icon: MessageSquare,
      checklist: [
        "Comprensión de intenciones complejas",
        "Respuestas contextuales y personalizadas",
        "Aprendizaje continuo de interacciones"
      ]
    },
    {
      _id: "3",
      _title: "Automatización de Flujos",
      description:
        "Orquestación de procesos complejos que abarcan múltiples aplicaciones y departamentos, creando rutas eficientes sin intervención humana.",
      icon: Workflow,
      checklist: [
        "Integración multisistema automática",
        "Flujos de trabajo personalizables",
        "Gestión de excepciones inteligente"
      ]
    },
    {
      _id: "4",
      _title: "Analítica en Tiempo Real",
      description:
        "Identificamos cuellos de botella y oportunidades de optimización a través del análisis continuo de datos y métricas de rendimiento.",
      icon: BarChart3,
      checklist: [
        "Métricas de rendimiento en tiempo real",
        "Identificación automática de ineficiencias",
        "Reportes ejecutivos automatizados"
      ]
    },
    {
      _id: "5",
      _title: "Seguridad y Confidencialidad",
      description:
        "Priorizamos la integridad de tu información. Nuestros agentes operan en un entorno seguro y cumplen con los más altos estándares de protección de datos.",
      icon: Shield,
      checklist: [
        "Encriptación de datos en tránsito y en reposo",
        "Gestión de accesos y permisos granulares",
        "Cumplimiento de normativas de privacidad"
      ]
    },
    {
      _id: "6",
      _title: "Arquitectura Escalable",
      description:
        "Construimos sobre una base tecnológica robusta y flexible, diseñada para resolver problemas complejos del mundo real y crecer con tu organización.",
      icon: Cpu,
      checklist: [
        "Microservicios modulares y escalables",
        "Integración con APIs empresariales",
        "Adaptabilidad a diferentes entornos"
      ]
    },
  ]

  return (
    <Section>
      <Heading {...heading}>
        <h4>Nuestros Agentes Inteligentes en Acción</h4>
      </Heading>
      <p className="text-lg text-center max-w-3xl text-[--text-secondary] dark:text-[--dark-text-secondary] mb-8">
        Presentamos los "Gems": agentes digitales personalizados que se integran en tus flujos de trabajo para ejecutar 
        tareas de forma autónoma, precisa y sin descanso.
      </p>

      {/* Magic Bento layout inspired by React Bits */}
      <div className="grid w-full grid-cols-1 gap-4 sm:gap-5 lg:gap-6 lg:auto-rows-[minmax(140px,auto)] lg:grid-cols-6">
        {redustFeatures.map(({ _id, _title, description, icon, checklist }, i) => {
          const IconComponent = icon
          const span = (() => {
            switch (i) {
              case 0:
                return "lg:col-span-4 lg:row-span-2"
              case 1:
                return "lg:col-span-2 lg:row-span-2"
              case 2:
                return "lg:col-span-3 lg:row-span-2"
              case 3:
                return "lg:col-span-3 lg:row-span-2"
              case 4:
                return "lg:col-span-2 lg:row-span-2"
              case 5:
                return "lg:col-span-4 lg:row-span-2"
              default:
                return "lg:col-span-3 lg:row-span-2"
            }
          })()
          return (
            <article
              key={_id}
              className={`group relative flex h-full flex-col justify-between gap-4 rounded-2xl border border-[--border] bg-white/50 p-5 backdrop-blur-sm transition-all duration-300 dark:border-[--dark-border] dark:bg-white/5 ${span}`}
            >
              <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-[#D946EF]/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <figure className="flex size-12 items-center justify-center rounded-xl border border-[--border] bg-[--surface-secondary] p-3 text-[#D946EF] transition-colors group-hover:bg-[#F5D0FE] group-hover:text-[#A21CAF] dark:border-[--dark-border] dark:bg-[--dark-surface-secondary] dark:group-hover:bg-[#3B0A2A] dark:group-hover:text-[#F0ABFC]">
                <IconComponent className="h-6 w-6" />
              </figure>
              <div className="flex flex-col items-start gap-3">
                <h5 className="text-xl font-medium text-[--text-primary] dark:text-[--dark-text-primary]">{_title}</h5>
                <p className="text-pretty text-[--text-secondary] dark:text-[--dark-text-secondary]">{description}</p>
                <ul className="mt-1 space-y-2">
                  {checklist.map((item, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-[--text-tertiary] dark:text-[--dark-text-tertiary]">
                      <div className="size-1.5 rounded-full bg-[#D946EF]"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          )
        })}
      </div>

      <div className="flex items-center justify-center gap-3 md:order-3 mt-8">
        <TrackedButtonLink analyticsKey={eventsKey} href="#contacto" intent="primary" name="cta_click" size="lg">
          Solicitar Demo Personalizada
        </TrackedButtonLink>
        <TrackedButtonLink analyticsKey={eventsKey} href="#calcular-roi" intent="secondary" name="cta_click" size="lg">
          Calcular mi ROI
        </TrackedButtonLink>
      </div>
    </Section>
  )
}
