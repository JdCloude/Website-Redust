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
                href="https://twitter.com/redust_digital"
                className="text-[--text-secondary] hover:text-[--text-primary] dark:text-[--dark-text-secondary] dark:hover:text-[--dark-text-primary]"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="sr-only">Twitter</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M6.29 18.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0020 3.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.073 4.073 0 01.8 7.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 010 16.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </Link>
              <Link
                href="mailto:contacto@redust.com"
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
                  href="mailto:contacto@redust.com"
                  className="text-sm text-[--text-secondary] hover:text-[--text-primary] dark:text-[--dark-text-secondary] dark:hover:text-[--dark-text-primary]"
                >
                  contacto@redust.com
                </Link>
              </li>
              <li>
                <Link
                  href="tel:+1234567890"
                  className="text-sm text-[--text-secondary] hover:text-[--text-primary] dark:text-[--dark-text-secondary] dark:hover:text-[--dark-text-primary]"
                >
                  +1 (234) 567-890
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
