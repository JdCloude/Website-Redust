import { BaseHubImage } from "basehub/next-image";

import { Heading } from "../../../../common/heading";
import { Section } from "../../../../common/section-wrapper";
import { fragmentOn } from "basehub";
import { headingFragment } from "../../../../lib/basehub/fragments";
import { TrackedButtonLink } from "../../../../components/tracked-button";
import { GeneralEvents } from "../../../../lib/basehub/fragments";
import { TrendingUp, Clock, DollarSign, Building2, Heart, Factory } from "lucide-react";
import Image from "next/image";
import CardSwap, { Card } from "../../../../components/card-swap";

export const featuresSideBySideFragment = fragmentOn("FeaturesSideBySideComponent", {
  featuresSideBySideList: {
    items: {
      _title: true,
      subtitle: true,
      icon: {
        alt: true,
        url: true,
      },
    },
  },
  heading: headingFragment,
  actions: {
    _analyticsKey: true,
    _id: true,
    href: true,
    label: true,
    type: true,
  },
});

type FeaturesGrid = fragmentOn.infer<typeof featuresSideBySideFragment>;

export function SideFeatures({
  featuresSideBySideList,
  heading,
  actions,
  eventsKey,
}: FeaturesGrid & { eventsKey: GeneralEvents["ingestKey"] }) {
  const impactMetrics = [
    {
      _title: "Reducción de Errores Humanos",
      subtitle: "Aumenta la precisión a más del 99% en tareas de entrada de datos y procesamiento.",
      icon: TrendingUp,
      metric: "99%",
      description: "Precisión en tareas automatizadas"
    },
    {
      _title: "Aceleración de Ciclos",
      subtitle: "Reduce los tiempos de respuesta de horas a minutos en procesos clave como la atención al cliente.",
      icon: Clock,
      metric: "90%",
      description: "Reducción en tiempos de respuesta"
    },
    {
      _title: "Incremento del ROI",
      subtitle: "Nuestros clientes ven un retorno de inversión significativo en los primeros 6 meses.",
      icon: DollarSign,
      metric: "3x",
      description: "Retorno de inversión promedio"
    },
  ];

  const sectorSolutions = [
    {
      _title: "Salud",
      subtitle: "Automatización de la gestión de citas, transcripción de notas médicas y facturación.",
      icon: Heart,
      features: [
        "Gestión automática de citas",
        "Transcripción de notas médicas",
        "Facturación automatizada",
        "Cumplimiento HIPAA"
      ]
    },
    {
      _title: "Gobierno",
      subtitle: "Optimización de la gestión de trámites, solicitudes ciudadanas y archivo digital.",
      icon: Building2,
      features: [
        "Gestión de trámites ciudadanos",
        "Procesamiento de solicitudes",
        "Archivo digital automatizado",
        "Transparencia y auditoría"
      ]
    },
    {
      _title: "Industria",
      subtitle: "Gestión de órdenes de compra, seguimiento de inventario y logística.",
      icon: Factory,
      features: [
        "Gestión de órdenes de compra",
        "Seguimiento de inventario",
        "Optimización logística",
        "Mantenimiento predictivo"
      ]
    },
  ];

  return (
    <Section
      className="relative lg:container lg:mx-auto lg:!flex-row lg:gap-0 lg:p-28"
      container="full"
    >
      <div className="container relative top-0 mx-auto shrink self-stretch px-6 lg:w-1/2 lg:pl-0 lg:pr-12 xl:pr-20">
        <div className="sticky bottom-0 top-[calc(var(--header-height)+40px)] flex flex-col gap-10">
          <Heading className="items-start" {...heading}>
            <h4>El Impacto Medible de la Automatización</h4>
          </Heading>
          <p className="text-lg text-[--text-secondary] dark:text-[--dark-text-secondary]">
            Ir más allá de la eficiencia. Generamos un valor cuantificable para tu organización.
          </p>
          <div className="flex items-center gap-3 md:order-3">
            {actions?.map((action) => (
              <TrackedButtonLink
                key={action._id}
                analyticsKey={eventsKey}
                href={action.href}
                intent={action.type}
                name="main_cta_click"
                size="lg"
              >
                {action.label}
              </TrackedButtonLink>
            ))}
          </div>
        </div>
      </div>
      <div className="w-full flex-1 shrink-0 lg:w-1/2 lg:flex-1">
        <div className="relative h-[600px] px-6 lg:px-0">
          <CardSwap cardDistance={60} verticalDistance={70} delay={5000} pauseOnHover={false}>
            {impactMetrics.map(({ _title, subtitle, metric, description }, idx) => (
              <Card key={_title} className="overflow-hidden relative">
                <Image
                  src={idx === 0 ? "/cards/impact-errors.png" : idx === 1 ? "/cards/impact-cycles.png" : "/cards/impact-roi.png"}
                  alt={_title}
                  fill
                  className="object-cover opacity-90"
                  priority={idx === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                <div className="absolute left-4 right-4 bottom-4 text-white">
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-lg font-semibold">{_title}</h3>
                    <span className="text-2xl font-bold text-blue-400">{metric}</span>
                  </div>
                  <p className="mt-1 text-sm opacity-90">{subtitle}</p>
                  <p className="mt-1 text-xs opacity-70 font-medium">{description}</p>
                </div>
              </Card>
            ))}
          </CardSwap>
        </div>
      </div>
    </Section>
  );
}
