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

      <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
        {redustFeatures.map(({ _id, _title, description, icon, checklist }) => {
          const IconComponent = icon
          return (
            <article
              key={_id}
              className="flex flex-col gap-4 rounded-lg border border-[--border] p-6 [box-shadow:_70px_-20px_130px_0px_rgba(255,255,255,0.05)_inset] dark:border-[--dark-border] dark:[box-shadow:_70px_-20px_130px_0px_rgba(255,255,255,0.05)_inset] group hover:border-blue-200 hover:shadow-lg transition-all duration-300 dark:hover:border-blue-800"
            >
              <figure className="flex size-12 items-center justify-center rounded-full border border-[--border] bg-[--surface-secondary] p-3 dark:border-[--dark-border] dark:bg-[--dark-surface-secondary] group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors dark:group-hover:bg-blue-900 dark:group-hover:text-blue-400">
                <IconComponent className="h-6 w-6" />
              </figure>
              <div className="flex flex-col items-start gap-3">
                <h5 className="text-xl font-medium">{_title}</h5>
                <p className="text-pretty text-[--text-secondary] dark:text-[--dark-text-secondary]">{description}</p>
                <ul className="space-y-2">
                  {checklist.map((item, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-[--text-tertiary] dark:text-[--dark-text-tertiary]">
                      <div className="size-1.5 rounded-full bg-green-500"></div>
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
