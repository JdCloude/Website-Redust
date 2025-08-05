import NextForm from "next/form";
import * as React from "react";
import { Section } from "../../../common/section-wrapper";
import { Input } from "../../../common/input";
import { parseFormData, sendEvent } from "basehub/events";
import { fragmentOn } from "basehub";
import { TrackedButtonLink } from "../../../components/tracked-button";
import { Calculator, Download } from "lucide-react";

export const newsletterFragment = fragmentOn("Newsletter", {
  title: true,
  description: true,
  submissions: {
    ingestKey: true,
    schema: true,
  },
});

export type NewsletterFragment = fragmentOn.infer<typeof newsletterFragment>;

export function Newsletter({ newsletter }: { newsletter: NewsletterFragment }) {
  const emailInput = newsletter?.submissions?.schema?.find((field) => field.type === "email") || {
    name: "email",
    placeholder: "Enter your email",
    required: true
  };

  return (
    <Section
      className="bg-[--surface-secondary] !py-16 dark:bg-[--dark-surface-secondary]"
      container="full"
    >
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h5 className="text-3xl font-medium lg:text-4xl mb-4">
            ¿Listo para Transformar tu Organización?
          </h5>
          <p className="text-lg text-[--text-secondary] dark:text-[--dark-text-secondary] mb-8 max-w-2xl mx-auto">
            Descubre cómo nuestros agentes inteligentes pueden liberar el potencial de tu equipo y generar resultados medibles.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <div className="flex flex-col items-center gap-4 p-6 rounded-lg border border-[--border] dark:border-[--dark-border] bg-[--surface-primary] dark:bg-[--dark-surface-primary]">
              <div className="flex size-12 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400">
                <Calculator className="h-6 w-6" />
              </div>
              <h6 className="font-medium text-lg">Calcula tu ROI</h6>
              <p className="text-sm text-[--text-secondary] dark:text-[--dark-text-secondary]">
                Descubre cuánto puedes ahorrar con la automatización
              </p>
              <TrackedButtonLink
                href="#calcular-roi"
                intent="primary"
                name="roi_calculator_click"
                size="lg"
                className="w-full"
              >
                Calcular ROI
              </TrackedButtonLink>
            </div>

            <div className="flex flex-col items-center gap-4 p-6 rounded-lg border border-[--border] dark:border-[--dark-border] bg-[--surface-primary] dark:bg-[--dark-surface-primary]">
              <div className="flex size-12 items-center justify-center rounded-lg bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400">
                <Download className="h-6 w-6" />
              </div>
              <h6 className="font-medium text-lg">Guía de Automatización</h6>
              <p className="text-sm text-[--text-secondary] dark:text-[--dark-text-secondary]">
                Descarga nuestra guía gratuita sobre automatización inteligente
              </p>
              <TrackedButtonLink
                href="#descargar-guia"
                intent="secondary"
                name="guide_download_click"
                size="lg"
                className="w-full"
              >
                Descargar Guía
              </TrackedButtonLink>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-[--border] dark:border-[--dark-border]">
            <p className="text-sm text-[--text-tertiary] dark:text-[--dark-text-tertiary] mb-4">
              ¿Prefieres que te contactemos directamente?
            </p>
            <TrackedButtonLink
              href="#contacto"
              intent="primary"
              name="contact_us_click"
              size="lg"
            >
              Solicitar Demo Personalizada
            </TrackedButtonLink>
          </div>
        </div>
      </div>
    </Section>
  );
}
