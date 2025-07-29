import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GeneralEvents } from "../../lib/basehub/fragments";
import { basehub, fragmentOn } from "basehub";
import { AccordionFaq } from "../_sections/accordion-faq";
import { BigFeature, bigFeatureFragment } from "../_sections/features/big-feature";
import { Callout, calloutFragment } from "../_sections/callout-1";
import { Callout2, calloutv2Fragment } from "../_sections/callout-2";
import { Companies, companiesFragment } from "../_sections/companies";
import { Faq, faqFragment } from "../_sections/faq";
import { FeaturesGrid, featuresGridFragment } from "../_sections/features/features-grid";
import { FeaturesList, featureCardsComponent } from "../_sections/features/features-list";
import { Hero, heroFragment } from "../_sections/hero";
import { Pricing, pricingFragment } from "../_sections/pricing";
import { SideFeatures, featuresSideBySideFragment } from "../_sections/features/side-features";
import { Testimonials } from "../_sections/testimonials";
import { TestimonialsGrid, testimonialsGridFragment } from "../_sections/testimonials-grid";
import { PricingTable } from "../_sections/pricing-comparation";
import { Contact } from "../_sections/contact";
import { ROICalculator } from "../_sections/roi-calculator";
import { pricingTableFragment } from "../_sections/pricing-comparation/fragments";
import FeatureHero, { featureHeroFragment } from "../_sections/features/features-hero";
import { PageView } from "../../components/page-view";
import { FreeformText, freeformTextFragment } from "../_sections/freeform-text";
import { Form, formFragment } from "../_sections/form";
import {
  settingsLogoLiteFragment,
  SettingsLogoLiteFragment,
} from "../../components/form-components";
import "../../basehub.config";

export const dynamic = "force-static";
export const revalidate = 30;

export const generateStaticParams = async () => {
  // Para el despliegue inicial, solo generamos la página principal
  return [{ slug: [] }];
};

export const generateMetadata = async ({
  params: _params,
}: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata | undefined> => {
  const params = await _params;
  const data = await basehub().query({
    site: {
      settings: { metadata: { defaultTitle: true, titleTemplate: true, defaultDescription: true } },
      pages: {
        __args: {
          filter: {
            pathname: {
              eq: params.slug ? `/${params.slug.join("/")}` : "/",
            },
          },
        },
        items: {
          metadataOverrides: {
            title: true,
            description: true,
          },
        },
      },
    },
  });

  const page = data.site.pages.items.at(0);

  if (!page) {
    return notFound();
  }

  return {
    title: page.metadataOverrides.title ?? data.site.settings.metadata.defaultTitle,
    description:
      page.metadataOverrides.description ?? data.site.settings.metadata.defaultDescription,
  };
};

function SectionsUnion({
  sections,
  eventsKey,
  settings,
}: {
  sections: fragmentOn.infer<typeof sectionsFragment>["sections"];
  eventsKey: GeneralEvents["ingestKey"];
  settings: SettingsLogoLiteFragment;
}): React.ReactNode {
  if (!sections) return null;

  return sections.map((comp) => {
    switch (comp.__typename) {
      case "HeroComponent":
        return <Hero {...comp} key={comp._id} eventsKey={eventsKey} />;
      case "FeaturesCardsComponent":
        return <FeaturesList {...comp} key={comp._id} />;
      case "FeaturesGridComponent":
        return <FeaturesGrid {...comp} key={comp._id} eventsKey={eventsKey} />;
      case "CompaniesComponent":
        return <Companies {...comp} key={comp._id} />;
      case "FeaturesBigImageComponent":
        return <BigFeature {...comp} key={comp._id} />;
      case "FeaturesSideBySideComponent":
        return <SideFeatures {...comp} key={comp._id} eventsKey={eventsKey} />;
      case "CalloutComponent":
        return <Callout {...comp} key={comp._id} eventsKey={eventsKey} />;
      case "CalloutV2Component":
        return <Callout2 {...comp} key={comp._id} eventsKey={eventsKey} />;
      case "TestimonialSliderComponent":
        return <Testimonials {...comp} key={comp._id} />;
      case "TestimonialsGridComponent":
        return <TestimonialsGrid {...comp} key={comp._id} />;
      case "PricingComponent":
        return <Pricing {...comp} key={comp._id} />;
      case "FaqComponent":
        return <Faq {...comp} key={comp._id} />;
      case "FaqComponent":
        return <AccordionFaq {...comp} key={comp._id} eventsKey={eventsKey} />;
      case "PricingTableComponent":
        return <PricingTable {...comp} key={comp._id} />;
      case "FeatureHeroComponent":
        return <FeatureHero {...comp} key={comp._id} eventsKey={eventsKey} />;
      case "FreeformTextComponent":
        return <FreeformText {...comp} key={comp._id} />;
      case "FormComponent":
        return <Form {...comp} key={comp._id} settingsLogoLite={settings} />;
      default:
        return null;
    }
  });
}

const sectionsFragment = fragmentOn("PagesItem", {
  sections: {
    __typename: true,
    on_BlockDocument: { _id: true },
    on_HeroComponent: heroFragment,
    on_FeaturesCardsComponent: featureCardsComponent,
    on_FeaturesSideBySideComponent: featuresSideBySideFragment,
    on_FeaturesBigImageComponent: bigFeatureFragment,
    on_FeaturesGridComponent: featuresGridFragment,
    on_CompaniesComponent: companiesFragment,
    on_CalloutComponent: calloutFragment,
    on_CalloutV2Component: calloutv2Fragment,
    on_TestimonialSliderComponent: {
      _id: true,
      _title: true,
    },
    on_TestimonialsGridComponent: testimonialsGridFragment,
    on_PricingComponent: pricingFragment,
    on_PricingTableComponent: pricingTableFragment,
    on_FeatureHeroComponent: featureHeroFragment,
    on_FaqComponent: {
      layout: true,
      ...faqFragment,
    },
    on_FreeformTextComponent: freeformTextFragment,
    on_FormComponent: formFragment,
  },
});

export default async function DynamicPage({
  params: _params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  // Para el despliegue inicial, renderizamos directamente las secciones de Redust
  return (
    <>
      <PageView ingestKey="redust-events" />
      <div className="min-h-screen bg-[--surface-primary] dark:bg-[--dark-surface-primary]">
        {/* Hero Section */}
        <Hero 
          hero={{
            _id: "hero-1",
            _title: "Hero",
            title: "Transforma tu Organización con Agentes Inteligentes",
            subtitle: "Redust diseña agentes inteligentes a medida que eliminan cuellos de botella en procesos repetitivos, liberando a tu equipo para actividades estratégicas de alto valor.",
            socialProof: "El 77% de las empresas ya implementan automatización inteligente 🤖",
            statistics: [
              { label: "Reducción en tareas repetitivas", value: "95%" },
              { label: "Operación continua sin descanso", value: "24/7" }
            ],
            actions: [
              { label: "Solicitar Demo Personalizada", href: "#contacto" },
              { label: "Calcular mi ROI", href: "#calcular-roi" }
            ]
          }}
          eventsKey="redust-events"
        />
        
        {/* Features Grid */}
        <FeaturesGrid 
          featuresGrid={{
            _id: "features-1",
            _title: "Features",
            title: "Nuestros Agentes Inteligentes en Acción",
            subtitle: "Presentamos los 'Gems': agentes digitales personalizados que se integran en tus flujos de trabajo para ejecutar tareas de forma autónoma, precisa y sin descanso.",
            features: {
              items: []
            }
          }}
          eventsKey="redust-events"
        />
        
        {/* Side Features */}
        <SideFeatures 
          featuresSideBySide={{
            _id: "side-features-1",
            _title: "Side Features",
            title: "El Impacto Medible de la Automatización",
            subtitle: "Ir más allá de la eficiencia. Generamos un valor cuantificable para tu organización.",
            featuresSideBySideList: {
              items: []
            }
          }}
          eventsKey="redust-events"
        />
        
        {/* Pricing */}
        <Pricing 
          pricing={{
            _id: "pricing-1",
            _title: "Pricing",
            heading: {
              title: "Planes de Automatización Inteligente",
              subtitle: "Elige el nivel de automatización que mejor se adapte a las necesidades de tu empresa. Todos nuestros planes incluyen garantía de resultados medibles y ROI comprobado."
            },
            plans: {
              items: []
            }
          }}
        />
        
        {/* Testimonials */}
        <Testimonials />
        
        {/* FAQ */}
        <Faq 
          faq={{
            _id: "faq-1",
            _title: "FAQ",
            title: "Preguntas Frecuentes sobre Automatización",
            subtitle: "Resolvemos las dudas más comunes sobre nuestros agentes inteligentes y el proceso de automatización.",
            questions: {
              items: []
            }
          }}
        />
        
        {/* Callout */}
        <Callout 
          callout={{
            _id: "callout-1",
            _title: "Callout",
            title: "¿Por qué Redust es Diferente?",
            subtitle: "No vendemos bots: diseñamos asistentes que aprenden, colaboran y evolucionan contigo.",
            actions: []
          }}
          eventsKey="redust-events"
        />

        {/* ROI Calculator */}
        <ROICalculator />

        {/* Contact */}
        <Contact />
      </div>
    </>
  );
}
