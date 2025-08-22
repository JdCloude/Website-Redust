import type React from "react"
// removed basehub config
import "../styles/globals.css"
import { Geist, Geist_Mono } from "next/font/google"
import { Providers } from "./providers"
import { Newsletter } from "./_sections/newsletter"
// import { themeFragment } from "../context/basehub-theme-provider"
// removed BaseHub playground notification
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  fallback: [
    "Inter",
    "-apple-system",
    "BlinkMacSystemFont",
    "Segoe UI",
    "Roboto",
    "Oxygen",
    "Ubuntu",
    "Cantarell",
    "Fira Sans",
    "Droid Sans",
    "Helvetica Neue",
    "sans-serif",
  ],
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
  fallback: ["monaco", "monospace"],
})

// Configuraciones dinámicas

const envs: Record<string, { isValid: boolean; name: string; label: string }> = {}
const _vercel_url_env_name = "VERCEL_URL"
const isMainV0 = false

let allValid = true
const subscribeEnv = ({
  name,
  label,
  value,
}: {
  name: string
  label: string
  value: string | undefined
}) => {
  const isValid = !!value
  if (!isValid) {
    allValid = false
  }
  envs[name] = {
    isValid,
    name,
    label,
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Datos locales (sin BaseHub)
  const header = { navbar: { items: [] }, rightCtas: { items: [] } } as any
  const footer = { newsletter: { title: "", description: "", submissions: { schema: [] } } } as any

  return (
    <html suppressHydrationWarning lang="en">
      <body
        className={`min-h-svh max-w-[100vw] bg-[--surface-primary] text-[--text-primary] dark:bg-[--dark-surface-primary] dark:text-[--dark-text-primary] ${geistMono.variable} ${geist.variable} font-sans`}
      >
        <Providers>
          {/* Header */}
          <Header header={header} />
          <main className="min-h-[calc(100svh-var(--header-height))]">{children}</main>
          <Newsletter newsletter={footer.newsletter} />
          {/* Footer */}
          <Footer footer={footer} />
        </Providers>
      </body>
    </html>
  )
}

export const metadata = {
  generator: "Redust",
  title: "Redust - Agentes Inteligentes para Automatización Empresarial",
  description:
    "Transforma tu organización con agentes inteligentes personalizados. Automatiza procesos repetitivos, libera el potencial de tu equipo y genera ROI medible con nuestros Gems.",
  keywords: "automatización, agentes inteligentes, IA empresarial, transformación digital, ROI, eficiencia operativa, Gems, Redust",
  authors: [{ name: "Redust" }],
  creator: "Redust",
  publisher: "Redust",
  robots: "index, follow",
  openGraph: {
    title: "Redust - Agentes Inteligentes para Automatización Empresarial",
    description: "Transforma tu organización con agentes inteligentes personalizados. Automatiza procesos repetitivos y genera ROI medible.",
    type: "website",
    locale: "es_CO",
    siteName: "Redust",
  },
  twitter: {
    card: "summary_large_image",
    title: "Redust - Agentes Inteligentes para Automatización Empresarial",
    description: "Transforma tu organización con agentes inteligentes personalizados.",
  },
}
