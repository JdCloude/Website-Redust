// Removed BaseHub usage

// Fallback data cuando BaseHub no esté disponible
export const fallbackData = {
  header: {
    navbar: { items: [] },
    rightCtas: { items: [] }
  },
  footer: {
    newsletter: {
      title: "Stay updated",
      description: "Get the latest news and updates.",
      submissions: {
        schema: [
          {
            name: "email",
            type: "email",
            label: "Email",
            required: true,
            placeholder: "Enter your email"
          }
        ]
      }
    },
    copyright: `© ${new Date().getFullYear()} Redust. All rights reserved.`,
    navbar: [],
    socialLinks: []
  },
  settings: {
    theme: { accent: "blue", grayScale: "gray" },
    showUseTemplate: true
  }
};

// Función resiliente para consultas BaseHub
// Removed resilient query helper

// Helper específico para site data
export async function getSiteData() {
  return { site: fallbackData } as any
}

// Helper para playground data
export async function getPlaygroundData() {
  return { _sys: { playgroundInfo: null } } as any
}

// Helper para metadata de páginas
export async function getPageMetadata(pathname: string) {
  return {
    site: {
      settings: {
        metadata: {
          defaultTitle: "Redust - Agentes Inteligentes",
          titleTemplate: "%s | Redust",
          defaultDescription: "Transformamos tu organización con agentes inteligentes personalizados",
        },
      },
      pages: {
        items: [
          {
            metadataOverrides: {
              title: "Redust - Agentes Inteligentes",
              description:
                "Transformamos tu organización con agentes inteligentes personalizados",
            },
          },
        ],
      },
    },
  } as any
}