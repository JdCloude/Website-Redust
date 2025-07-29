import { Heading } from "../../../../common/heading"
import { Section } from "../../../../common/section-wrapper"
import { fragmentOn } from "basehub"
import { buttonFragment, headingFragment } from "../../../../lib/basehub/fragments"
import { TrackedButtonLink } from "../../../../components/tracked-button"
import type { GeneralEvents } from "../../../../lib/basehub/fragments"
import { Heart, Building2, Factory, GraduationCap, ShoppingCart, Truck } from "lucide-react"

export const featureCardsComponent = fragmentOn("FeaturesCardsComponent", {
  _analyticsKey: true,
  featuresCardsList: {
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

type FeaturesCards = fragmentOn.infer<typeof featureCardsComponent>

export function FeaturesList({
  heading,
  featuresCardsList,
  actions,
  eventsKey,
}: FeaturesCards & { eventsKey: GeneralEvents["ingestKey"] }) {
  const sectorSolutions = [
    {
      _id: "1",
      _title: "Salud",
      description: "Automatización de la gestión de citas, transcripción de notas médicas y facturación.",
      icon: Heart,
      features: [
        "Gestión automática de citas",
        "Transcripción de notas médicas",
        "Facturación automatizada",
        "Cumplimiento HIPAA"
      ],
      color: "text-red-600 dark:text-red-400",
      bgColor: "bg-red-100 dark:bg-red-900"
    },
    {
      _id: "2",
      _title: "Gobierno",
      description: "Optimización de la gestión de trámites, solicitudes ciudadanas y archivo digital.",
      icon: Building2,
      features: [
        "Gestión de trámites ciudadanos",
        "Procesamiento de solicitudes",
        "Archivo digital automatizado",
        "Transparencia y auditoría"
      ],
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-100 dark:bg-blue-900"
    },
    {
      _id: "3",
      _title: "Industria",
      description: "Gestión de órdenes de compra, seguimiento de inventario y logística.",
      icon: Factory,
      features: [
        "Gestión de órdenes de compra",
        "Seguimiento de inventario",
        "Optimización logística",
        "Mantenimiento predictivo"
      ],
      color: "text-orange-600 dark:text-orange-400",
      bgColor: "bg-orange-100 dark:bg-orange-900"
    },
    {
      _id: "4",
      _title: "Educación",
      description: "Automatización de procesos administrativos y gestión de estudiantes.",
      icon: GraduationCap,
      features: [
        "Gestión de matrículas",
        "Calificaciones automáticas",
        "Comunicación con padres",
        "Reportes académicos"
      ],
      color: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-100 dark:bg-green-900"
    },
    {
      _id: "5",
      _title: "Retail",
      description: "Optimización de inventarios, atención al cliente y análisis de ventas.",
      icon: ShoppingCart,
      features: [
        "Gestión de inventario",
        "Atención al cliente 24/7",
        "Análisis de ventas",
        "Recomendaciones personalizadas"
      ],
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-100 dark:bg-purple-900"
    },
    {
      _id: "6",
      _title: "Logística",
      description: "Automatización de rutas, seguimiento de envíos y gestión de flotas.",
      icon: Truck,
      features: [
        "Optimización de rutas",
        "Seguimiento de envíos",
        "Gestión de flotas",
        "Predicción de demandas"
      ],
      color: "text-indigo-600 dark:text-indigo-400",
      bgColor: "bg-indigo-100 dark:bg-indigo-900"
    },
  ]

  return (
    <Section>
      <Heading {...heading}>
        <h4>Soluciones Diseñadas para tu Sector</h4>
      </Heading>
      <p className="text-lg text-center max-w-3xl text-[--text-secondary] dark:text-[--dark-text-secondary] mb-8">
        Entendemos los desafíos únicos de tu industria y creamos agentes especializados para resolverlos.
      </p>

      <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {sectorSolutions.map(({ _id, _title, description, icon, features, color, bgColor }) => {
          const IconComponent = icon
          return (
            <article
              key={_id}
              className="flex flex-col gap-4 rounded-lg border border-[--border] p-6 [box-shadow:_70px_-20px_130px_0px_rgba(255,255,255,0.05)_inset] dark:border-[--dark-border] dark:[box-shadow:_70px_-20px_130px_0px_rgba(255,255,255,0.05)_inset] group hover:border-blue-200 hover:shadow-lg transition-all duration-300 dark:hover:border-blue-800"
            >
              <figure className={`flex size-12 items-center justify-center rounded-full border border-[--border] p-3 dark:border-[--dark-border] ${bgColor}`}>
                <IconComponent className={`h-6 w-6 ${color}`} />
              </figure>
              <div className="flex flex-col items-start gap-3">
                <h5 className="text-xl font-medium">{_title}</h5>
                <p className="text-pretty text-[--text-secondary] dark:text-[--dark-text-secondary]">{description}</p>
                <ul className="space-y-2">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-[--text-tertiary] dark:text-[--dark-text-tertiary]">
                      <div className="size-1.5 rounded-full bg-green-500"></div>
                      {feature}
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
