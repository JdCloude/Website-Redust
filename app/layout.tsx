import type React from "react"
import "../basehub.config"
import "../styles/globals.css"
import { Geist, Geist_Mono } from "next/font/google"
import { basehub } from "basehub"
import { Toolbar } from "basehub/next-toolbar"
import { Providers } from "./providers"
import { footerFragment, headerFragment } from "../lib/basehub/fragments"
import { Newsletter } from "./_sections/newsletter"
import { themeFragment } from "../context/basehub-theme-provider"
import { PlaygroundSetupModal } from "../components/playground-notification"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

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

export const dynamic = "force-static"
export const revalidate = 30

const envs: Record<string, { isValid: boolean; name: string; label: string }> = {}
const _vercel_url_env_name = "VERCEL_URL"
const isMainV0 = process.env[_vercel_url_env_name]?.startsWith("preview-marketing-website-kzmjf1op81y5jmaxfghl")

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
  const [
    {
      site: { footer, settings, header },
    },
  ] = await Promise.all([
    basehub().query({
      site: {
        settings: {
          theme: themeFragment,
          logo: {
            dark: {
              url: "/redust-logo-dark.png",
              alt: "Redust",
              width: 32,
              height: 32,
              aspectRatio: 1,
              blurDataURL:
                "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cGF0aCBkPSJNNiA4QzYgNi44OTU0MyA2Ljg5NTQzIDYgOCA2SDE2QzE5LjMxMzcgNiAyMiA4LjY4NjI5IDIyIDEyQzIyIDE0LjIwOTEgMjAuNzY2NSAxNi4xMDQ2IDE4LjkyOTcgMTcuMDYxNUwyMi43MDcxIDIwLjgzODlDMjMuMDk3NiAyMS4yMjk0IDIzLjA5NzYgMjEuODYyNiAyMi43MDcxIDIyLjI1MzFDMjIuMzE2NiAyMi42NDM2IDIxLjY4MzQgMjIuNjQzNiAyMS4yOTI5IDIyLjI1MzFMMTcuNTE1NSAxOC40NzU3QzE3LjAxMDQgMTguNjU1NSAxNi40Njc3IDE4Ljc1IDE1LjkgMTguNzVIMTBWMjJDMTAgMjIuNTUyMyA5LjU1MjI4IDIzIDkgMjNDOC40NDc3MiAyMyA4IDIyLjU1MjMgOCAyMlYyMEg3QzYuNDQ3NzIgMjAgNiAxOS41NTIzIDYgMTlWOFpNMTAgMTBWMTQuNzVIMTZDMTcuNzk0OSAxNC43NSAxOS4yNSAxMy4yOTQ5IDE5LjI1IDExLjVDMTkuMjUgOS43MDUwNyAxNy43OTQ5IDguMjUgMTYgOC4yNUgxMFYxMFoiIGZpbGw9IndoaXRlIi8+Cjwvc3ZnPgo=",
            },
            light: {
              url: "/redust-logo-light.png",
              alt: "Redust",
              width: 32,
              height: 32,
              aspectRatio: 1,
              blurDataURL:
                "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cGF0aCBkPSJNNiA4QzYgNi44OTU0MyA2Ljg5NTQzIDYgOCA2SDE2QzE5LjMxMzcgNiAyMiA4LjY4NjI5IDIyIDEyQzIyIDE0LjIwOTEgMjAuNzY2NSAxNi4xMDQ2IDE4LjkyOTcgMTcuMDYxNUwyMi43MDcxIDIwLjgzODlDMjMuMDk3NiAyMS4yMjk0IDIzLjA5NzYgMjEuODYyNiAyMi43MDcxIDIyLjI1MzFDMjIuMzE2NiAyMi42NDM2IDIxLjY4MzQgMjIuNjQzNiAyMS4yOTI5IDIyLjI1MzFMMTcuNTE1NSAxOC40NzU3QzE3LjAxMDQgMTguNjU1NSAxNi40Njc3IDE4Ljc1IDE1LjkgMTguNzVIMTBWMjJDMTAgMjIuNTUyMyA5LjU1MjI4IDIzIDkgMjNDOC40NDc3MiAyMyA4IDIyLjU1MjMgOCAyMlYyMEg3QzYuNDQ3NzIgMjAgNiAxOS41NTIzIDYgMTlWOFpNMTAgMTBWMTQuNzVIMTZDMTcuNzk0OSAxNC43NSAxOS4yNSAxMy4yOTQ5IDE5LjI1IDExLjVDMTkuMjUgOS43MDUwNyAxNy43OTQ5IDguMjUgMTYgOC4yNUgxMFYxMFoiIGZpbGw9ImN1cnJlbnRDb2xvciIvPgo8L3N2Zz4K",
            },
          },
          showUseTemplate: true,
        },
        header: headerFragment,
        footer: footerFragment,
      },
    }),
  ])

  let playgroundNotification = null

  subscribeEnv({
    name: "BASEHUB_TOKEN",
    label: "BaseHub Read Token",
    value: process.env.BASEHUB_TOKEN,
  })

  if (!isMainV0 && !allValid && process.env.NODE_ENV !== "production") {
    const playgroundData = await basehub().query({
      _sys: {
        playgroundInfo: {
          expiresAt: true,
          editUrl: true,
          claimUrl: true,
        },
      },
    })

    if (playgroundData._sys.playgroundInfo) {
      playgroundNotification = <PlaygroundSetupModal playgroundInfo={playgroundData._sys.playgroundInfo} envs={envs} />
    }
  }

  return (
    <html suppressHydrationWarning lang="en">
      <body
        className={`min-h-svh max-w-[100vw] bg-[--surface-primary] text-[--text-primary] dark:bg-[--dark-surface-primary] dark:text-[--dark-text-primary] ${geistMono.variable} ${geist.variable} font-sans`}
      >
        <Providers theme={settings.theme}>
          {!isMainV0 && <Toolbar />}
          {playgroundNotification}
          {/* Header */}
          <Header logo={settings.logo} header={header} />
          <main className="min-h-[calc(100svh-var(--header-height))]">{children}</main>
          <Newsletter newsletter={footer.newsletter} />
          {/* Footer */}
          <Footer footer={footer} logo={settings.logo} />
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
