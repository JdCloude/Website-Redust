import Link from "next/link"
import { fragmentOn } from "basehub"
import { buttonFragment } from "../lib/basehub/fragments"

export const footerFragment = fragmentOn("FooterComponent", {
  links: buttonFragment,
})

type Footer = fragmentOn.infer<typeof footerFragment>

export function Footer({ footer }: { footer?: Footer }) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-[--border] bg-[--surface-primary] dark:border-[--dark-border] dark:bg-[--dark-surface-primary]">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Logo and Description */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-black text-white dark:bg-white dark:text-black">
                <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M6 8C6 6.89543 6.89543 6 8 6H16C19.3137 6 22 8.68629 22 12C22 14.2091 20.7665 16.1046 18.9297 17.0615L22.7071 20.8389C23.0976 21.2294 23.0976 21.8626 22.7071 22.2531C22.3166 22.6436 21.6834 22.6436 21.2929 22.2531L17.5155 18.4757C17.0104 18.6513 16.4677 18.75 15.9 18.75H8C6.89543 18.75 6 17.8546 6 16.75V8Z"
                    fill="currentColor"
                  />
                  <path
                    d="M10 10V14.75H15.9C17.4568 14.75 18.75 13.4568 18.75 11.9C18.75 10.3432 17.4568 9.05 15.9 9.05H10V10Z"
                    fill="white"
                  />
                </svg>
              </div>
              <span className="text-xl font-bold text-[--text-primary] dark:text-[--dark-text-primary]">Redust</span>
            </div>
            <p className="text-sm text-[--text-secondary] dark:text-[--dark-text-secondary] mb-4">
              Transformación digital con propósito, medible y centrada en el potencial humano.
            </p>
            <div className="flex space-x-4">
              <Link
                href="https://linkedin.com/company/redust"
                className="text-[--text-secondary] hover:text-[--text-primary] dark:text-[--dark-text-secondary] dark:hover:text-[--dark-text-primary]"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="sr-only">LinkedIn</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z"
                    clipRule="evenodd"
                  />
                </svg>
              </Link>
              <Link
                href="https://www.instagram.com/redust.io/"
                className="text-[--text-secondary] hover:text-[--text-primary] dark:text-[--dark-text-secondary] dark:hover:text-[--dark-text-primary]"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="sr-only">Instagram</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 0C7.284 0 6.944.012 5.877.06 2.246.227.227 2.246.06 5.877.012 6.944 0 7.284 0 10s.012 3.056.06 4.123c.167 3.631 2.186 5.65 5.817 5.817C6.944 19.988 7.284 20 10 20s3.056-.012 4.123-.06c3.631-.167 5.65-2.186 5.817-5.817C19.988 13.056 20 12.716 20 10s-.012-3.056-.06-4.123C19.773 2.246 17.754.227 14.123.06 13.056.012 12.716 0 10 0zm0 1.802c2.67 0 2.987.01 4.042.059 2.71.123 3.975 1.409 4.099 4.099.048 1.054.057 1.37.057 4.04 0 2.67-.009 2.986-.057 4.04-.124 2.69-1.387 3.975-4.1 4.099-1.054.048-1.37.058-4.041.058-2.67 0-2.987-.01-4.04-.058-2.717-.124-3.977-1.416-4.1-4.1-.048-1.054-.058-1.37-.058-4.041 0-2.67.01-2.986.058-4.04.124-2.69 1.387-3.975 4.1-4.1 1.054-.048 1.37-.058 4.04-.058zM10 4.865a5.135 5.135 0 100 10.27 5.135 5.135 0 000-10.27zm0 8.468a3.333 3.333 0 110-6.666 3.333 3.333 0 010 6.666zm5.338-9.87a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4z" clipRule="evenodd" />
                </svg>
              </Link>
              <Link
                href="mailto:cj.enterprisetech@gmail.com"
                className="text-[--text-secondary] hover:text-[--text-primary] dark:text-[--dark-text-secondary] dark:hover:text-[--dark-text-primary]"
              >
                <span className="sr-only">Email</span>
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-[--text-primary] dark:text-[--dark-text-primary] mb-4">
              Servicios
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#diagnostico"
                  className="text-sm text-[--text-secondary] hover:text-[--text-primary] dark:text-[--dark-text-secondary] dark:hover:text-[--dark-text-primary]"
                >
                  Diagnóstico Digital
                </Link>
              </li>
              <li>
                <Link
                  href="#transformacion"
                  className="text-sm text-[--text-secondary] hover:text-[--text-primary] dark:text-[--dark-text-secondary] dark:hover:text-[--dark-text-primary]"
                >
                  Transformación Integral
                </Link>
              </li>
              <li>
                <Link
                  href="#acompanamiento"
                  className="text-sm text-[--text-secondary] hover:text-[--text-primary] dark:text-[--dark-text-secondary] dark:hover:text-[--dark-text-primary]"
                >
                  Acompañamiento Continuo
                </Link>
              </li>
              <li>
                <Link
                  href="#consultoria"
                  className="text-sm text-[--text-secondary] hover:text-[--text-primary] dark:text-[--dark-text-secondary] dark:hover:text-[--dark-text-primary]"
                >
                  Consultoría Estratégica
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-[--text-primary] dark:text-[--dark-text-primary] mb-4">
              Empresa
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#nosotros"
                  className="text-sm text-[--text-secondary] hover:text-[--text-primary] dark:text-[--dark-text-secondary] dark:hover:text-[--dark-text-primary]"
                >
                  Nosotros
                </Link>
              </li>
              <li>
                <Link
                  href="#casos-estudio"
                  className="text-sm text-[--text-secondary] hover:text-[--text-primary] dark:text-[--dark-text-secondary] dark:hover:text-[--dark-text-primary]"
                >
                  Casos de Estudio
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-sm text-[--text-secondary] hover:text-[--text-primary] dark:text-[--dark-text-secondary] dark:hover:text-[--dark-text-primary]"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="#carreras"
                  className="text-sm text-[--text-secondary] hover:text-[--text-primary] dark:text-[--dark-text-secondary] dark:hover:text-[--dark-text-primary]"
                >
                  Carreras
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-[--text-primary] dark:text-[--dark-text-primary] mb-4">
              Contacto
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#contacto"
                  className="text-sm text-[--text-secondary] hover:text-[--text-primary] dark:text-[--dark-text-secondary] dark:hover:text-[--dark-text-primary]"
                >
                  Hablar con un experto
                </Link>
              </li>
              <li>
                <Link
                  href="mailto:cj.enterprisetech@gmail.com"
                  className="text-sm text-[--text-secondary] hover:text-[--text-primary] dark:text-[--dark-text-secondary] dark:hover:text-[--dark-text-primary]"
                >
                  cj.enterprisetech@gmail.com
                </Link>
              </li>
              <li>
                <Link
                  href="tel:+573238713138"
                  className="text-sm text-[--text-secondary] hover:text-[--text-primary] dark:text-[--dark-text-secondary] dark:hover:text-[--dark-text-primary]"
                >
                  +57 323 871 3138
                </Link>
              </li>
              <li>
                <span className="text-sm text-[--text-secondary] dark:text-[--dark-text-secondary]">
                  Lun - Vie: 9:00 - 18:00
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-[--border] pt-8 dark:border-[--dark-border]">
          <div className="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
            <p className="text-sm text-[--text-secondary] dark:text-[--dark-text-secondary]">
              © {currentYear} Redust. Todos los derechos reservados.
            </p>
            <div className="flex space-x-6">
              <Link
                href="/privacidad"
                className="text-sm text-[--text-secondary] hover:text-[--text-primary] dark:text-[--dark-text-secondary] dark:hover:text-[--dark-text-primary]"
              >
                Política de Privacidad
              </Link>
              <Link
                href="/terminos"
                className="text-sm text-[--text-secondary] hover:text-[--text-primary] dark:text-[--dark-text-secondary] dark:hover:text-[--dark-text-primary]"
              >
                Términos de Servicio
              </Link>
              <Link
                href="/cookies"
                className="text-sm text-[--text-secondary] hover:text-[--text-primary] dark:text-[--dark-text-secondary] dark:hover:text-[--dark-text-primary]"
              >
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
