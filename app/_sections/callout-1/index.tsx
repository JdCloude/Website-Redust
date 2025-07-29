import clsx from "clsx";

import { Section } from "../../../common/section-wrapper";
import { fragmentOn } from "basehub";

import s from "./callout-1.module.css";
import { TrackedButtonLink } from "../../../components/tracked-button";
import { buttonFragment } from "../../../lib/basehub/fragments";
import { GeneralEvents } from "../../../lib/basehub/fragments";
import { Bot, Target, TrendingUp, Shield } from "lucide-react";

export const calloutFragment = fragmentOn("CalloutComponent", {
  _analyticsKey: true,
  title: true,
  subtitle: true,
  actions: buttonFragment,
});
type Callout = fragmentOn.infer<typeof calloutFragment>;

export function Callout(callout: Callout & { eventsKey: GeneralEvents["ingestKey"] }) {
  const differentiators = [
    {
      icon: Bot,
      title: "Personalización vs. Soluciones Genéricas",
      description: "A diferencia de proveedores de chatbots estandarizados, cada solución Redust se adapta específicamente al contexto único del cliente."
    },
    {
      icon: Target,
      title: "Enfoque en Resultados Tangibles",
      description: "Compromiso con métricas específicas de mejora: tiempo ahorrado, costos reducidos, satisfacción incrementada."
    },
    {
      icon: TrendingUp,
      title: "Evolución Continua",
      description: "Los Gems no son implementaciones estáticas; evolucionan constantemente basándose en feedback y nuevos patrones."
    },
    {
      icon: Shield,
      title: "Consultoría + Implementación",
      description: "Combinación única de asesoramiento en optimización de procesos con capacidad de implementación tecnológica."
    }
  ];

  return (
    <Section>
      <article className="relative flex flex-col items-center justify-center gap-9 self-stretch overflow-hidden rounded-xl border border-[--border] bg-[--surface-secondary] p-6 dark:border-[--dark-border] dark:bg-[--dark-surface-secondary]">
        {/* Lines and bg  */}
        <div
          className={clsx(
            "bg-linear-to-l absolute left-0 top-10 h-px w-full from-black/40 to-transparent dark:from-white/40 dark:to-transparent",
            s.line,
          )}
        />
        <div
          className={clsx(
            "bg-linear-to-l absolute bottom-[72px] left-0 h-px w-full from-black/40 to-transparent dark:from-white/40 dark:to-transparent",
            s.line,
          )}
        />
        <div
          className={clsx(
            "bg-linear-to-l absolute bottom-7 left-0 h-px w-full from-black/40 to-transparent dark:from-white/40 dark:to-transparent",
            s.line,
          )}
        />
        <div className="absolute left-0 top-0 z-10 h-full w-full bg-[--surface-secondary] blur-3xl filter dark:bg-[--dark-surface-secondary]" />
        {/* -------- */}
        <div className="relative z-20 flex flex-col items-center gap-2 text-center">
          <h4 className="text-center text-3xl font-medium tracking-tighter text-[--text-primary] dark:text-[--dark-text-primary] sm:max-w-full sm:px-0 md:text-4xl">
            ¿Por qué Redust es Diferente?
          </h4>
          <p className="text-lg text-[--text-secondary] dark:text-[--dark-text-secondary] md:text-xl">
            No vendemos bots: diseñamos asistentes que aprenden, colaboran y evolucionan contigo.
          </p>
        </div>

        {/* Differentiators Grid */}
        <div className="relative z-20 grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
          {differentiators.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div key={index} className="flex items-start gap-4 p-4 rounded-lg bg-[--surface-primary] dark:bg-[--dark-surface-primary] border border-[--border] dark:border-[--dark-border]">
                <div className="flex-shrink-0">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400">
                    <IconComponent className="h-5 w-5" />
                  </div>
                </div>
                <div>
                  <h5 className="font-medium text-[--text-primary] dark:text-[--dark-text-primary] mb-2">
                    {item.title}
                  </h5>
                  <p className="text-sm text-[--text-secondary] dark:text-[--dark-text-secondary]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="relative z-10 flex items-center gap-2">
          {callout.actions?.map((action) => (
            <TrackedButtonLink
              key={action._id}
              analyticsKey={callout.eventsKey}
              href={action.href}
              intent={action.type}
              name="secondary_cta_click"
            >
              {action.label}
            </TrackedButtonLink>
          ))}
        </div>
      </article>
    </Section>
  );
}
