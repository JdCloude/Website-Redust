import { CheckIcon } from "@radix-ui/react-icons"
import type { SVGProps } from "react"
import clsx from "clsx"

import { Heading } from "../../../common/heading"
import { Section } from "../../../common/section-wrapper"
import { ButtonLink } from "../../../common/button"
import { fragmentOn } from "basehub"
import { headingFragment } from "../../../lib/basehub/fragments"
import { Zap, Crown, Rocket, Bot, Cpu, Shield } from "lucide-react"

import s from "./pricing.module.css"

export const pricingPlanItemFragment = fragmentOn("PlanComponent", {
  plan: {
    _id: true,
    _title: true,
    price: true,
    billed: true,
    isMostPopular: true,
    list: {
      items: {
        _title: true,
        _id: true,
      },
    },
  },
})

export const pricingFragment = fragmentOn("PricingComponent", {
  heading: headingFragment,
  plans: {
    items: pricingPlanItemFragment,
  },
})

type Pricing = fragmentOn.infer<typeof pricingFragment>

export function Pricing(pricing: Pricing) {
  const redustPlans = [
    {
      _id: "1",
      _title: "Esencial",
      price: "$350.000",
      billed: "COP mensuales",
      isMostPopular: false,
      icon: Zap,
      description: "Automatiza tu proceso de pedidos y olvídate del copy-paste para siempre.",
      list: {
        items: [
          { _id: "1", _title: "1 Agente inteligente personalizado" },
          { _id: "2", _title: "Integración con 2 sistemas" },
          { _id: "3", _title: "Automatización de 1 proceso crítico" },
          { _id: "4", _title: "Soporte por email" },
          { _id: "5", _title: "Reportes básicos" },
          { _id: "6", _title: "Implementación en 2 semanas" },
        ],
      },
    },
    {
      _id: "2",
      _title: "Crecimiento",
      price: "$750.000",
      billed: "COP mensuales",
      isMostPopular: true,
      icon: Crown,
      description: "Optimiza y acelera tu operación de ventas con un agente que se integra a tus herramientas clave.",
      list: {
        items: [
          { _id: "1", _title: "3 Agentes inteligentes personalizados" },
          { _id: "2", _title: "Integración con 5 sistemas" },
          { _id: "3", _title: "Automatización de 3 procesos críticos" },
          { _id: "4", _title: "Soporte prioritario por chat" },
          { _id: "5", _title: "Analítica avanzada y KPIs" },
          { _id: "6", _title: "Capacitación del equipo" },
          { _id: "7", _title: "Implementación en 4 semanas" },
          { _id: "8", _title: "Garantía de ROI en 6 meses" },
        ],
      },
    },
    {
      _id: "3",
      _title: "Enterprise",
      price: "Personalizado",
      billed: "según necesidades",
      isMostPopular: false,
      icon: Rocket,
      description: "Transformación integral de procesos con agentes inteligentes que liberan el potencial estratégico de tu equipo.",
      list: {
        items: [
          { _id: "1", _title: "Agentes ilimitados personalizados" },
          { _id: "2", _title: "Integración con todos tus sistemas" },
          { _id: "3", _title: "Automatización completa de procesos" },
          { _id: "4", _title: "Soporte 24/7 con gerente dedicado" },
          { _id: "5", _title: "Analítica predictiva y AI avanzada" },
          { _id: "6", _title: "Consultoría estratégica incluida" },
          { _id: "7", _title: "Implementación con metodología ágil" },
          { _id: "8", _title: "Garantía de resultados medibles" },
        ],
      },
    },
  ]

  return (
    <Section className="xl:max-w-screen-xl" id="pricing">
      <Heading>
        <h4>Planes de Automatización Inteligente</h4>
      </Heading>
      <p className="text-lg text-center max-w-3xl text-[--text-secondary] dark:text-[--dark-text-secondary] mb-8">
        Elige el nivel de automatización que mejor se adapte a las necesidades de tu empresa. 
        Todos nuestros planes incluyen garantía de resultados medibles y ROI comprobado.
      </p>

      <div className="flex flex-col gap-5 self-stretch lg:flex-row">
        {redustPlans.map((plan) => (
          <RedustPricingCard key={plan._title} {...plan} />
        ))}
      </div>

      <div className="mt-12 text-center">
        <p className="text-sm text-[--text-secondary] dark:text-[--dark-text-secondary]">
          ¿Necesitas un plan personalizado?{" "}
          <ButtonLink
            href="#contacto"
            className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 underline"
          >
            Contáctanos
          </ButtonLink>{" "}
          para una propuesta a medida.
        </p>
      </div>
    </Section>
  )
}

function RedustPricingCard(item: any) {
  const IconComponent = item.icon

  return (
    <article
      key={item._title}
      className={clsx(
        "relative flex flex-1 flex-col overflow-hidden rounded-2xl border border-[--border] dark:border-[--dark-border]",
        s.pricingCard,
        item.isMostPopular && "border-blue-500 bg-blue-50/50 dark:bg-blue-950/20",
      )}
    >
      <header className="flex flex-col gap-4 px-8 pb-0 pt-10">
        {item.isMostPopular ? (
          <span className="absolute left-1/2 top-4 -translate-x-1/2 bg-blue-600 text-center text-xs font-medium text-white px-3 py-1 rounded-full lg:text-sm">
            Más popular
          </span>
        ) : null}

        <div className="flex justify-center mb-2">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400">
            <IconComponent className="h-6 w-6" />
          </div>
        </div>

        <span className="text-center text-3xl font-medium lg:text-4xl">{item.price}</span>
        <div className="flex flex-col">
          <h5 className="text-center text-lg font-medium lg:text-xl">{item._title}</h5>
          <p className="text-center text-sm text-[--text-tertiary] dark:text-[--dark-text-tertiary] lg:text-base">
            {item.billed}
          </p>
          <p className="text-center text-sm text-[--text-secondary] dark:text-[--dark-text-secondary] mt-2">
            {item.description}
          </p>
        </div>
      </header>

      <div className="flex flex-1 flex-col gap-6 p-6 !pb-12 lg:p-8">
        <ul className="flex flex-col gap-4">
          {item.list.items.map((feature: any) => (
            <li
              key={feature._title}
              className="flex items-start gap-3 text-sm text-[--text-secondary] dark:text-[--dark-text-secondary] lg:text-base"
            >
              <CheckIcon className="mt-0.5 size-4 shrink-0 lg:size-5 text-green-500" />
              <span>{feature._title}</span>
            </li>
          ))}
        </ul>
      </div>

      <footer className="relative flex w-full items-center self-stretch p-8 pt-0">
        {item.isMostPopular ? (
          <Shadow className="pointer-events-none absolute left-0 top-0 h-full w-full origin-bottom scale-[2.0] text-blue-500" />
        ) : null}
        <ButtonLink
          className={clsx(
            "z-10 w-full justify-center",
            item.isMostPopular
              ? "bg-blue-600 text-white hover:bg-blue-700"
              : "border border-[--border] bg-transparent text-[--text-primary] hover:bg-[--surface-secondary] dark:border-[--dark-border] dark:text-[--dark-text-primary] dark:hover:bg-[--dark-surface-secondary]",
          )}
          href="#contacto"
          intent={item.isMostPopular ? "primary" : "secondary"}
          size="lg"
        >
          {item.isMostPopular ? "Comenzar automatización" : "Solicitar información"}
        </ButtonLink>
      </footer>
    </article>
  )
}

function Shadow(props: SVGProps<SVGSVGElement>) {
  return (
    <svg fill="none" viewBox="0 0 312 175" xmlns="http://www.w3.org/2000/svg" {...props}>
      <g filter="url(#filter0_f_6956_27669)">
        <path
          d="M-41 398C-41 371.998 -35.9174 346.251 -26.0424 322.229C-16.1673 298.206 -1.69321 276.379 16.5535 257.993C34.8002 239.607 56.4622 225.022 80.3027 215.072C104.143 205.121 129.695 200 155.5 200C181.305 200 206.857 205.121 230.697 215.072C254.538 225.022 276.2 239.607 294.446 257.993C312.693 276.379 327.167 298.206 337.042 322.229C346.917 346.251 352 371.998 352 398L-41 398Z"
          fill="currentColor"
        />
      </g>
      <defs>
        <filter
          colorInterpolationFilters="sRGB"
          filterUnits="userSpaceOnUse"
          height="598"
          id="filter0_f_6956_27669"
          width="793"
          x="-241"
          y="0"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
          <feGaussianBlur result="effect1_foregroundBlur_6956_27669" stdDeviation="100" />
        </filter>
      </defs>
    </svg>
  )
}
