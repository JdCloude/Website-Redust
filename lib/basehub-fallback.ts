import { basehub } from "basehub";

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
export async function resilientBaseHubQuery<T>(
  queryFn: () => Promise<T>,
  fallback: T,
  timeout: number = 10000
): Promise<T> {
  try {
    // Crear promise con timeout
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('BaseHub query timeout')), timeout)
    );

    const result = await Promise.race([queryFn(), timeoutPromise]);
    return result;
  } catch (error) {
    console.warn('BaseHub query failed, using fallback data:', error);
    return fallback;
  }
}

// Helper específico para site data
export async function getSiteData() {
  const { footerFragment, headerFragment } = await import("./basehub/fragments");
  
  return resilientBaseHubQuery(
    () => basehub().query({
      site: {
        header: headerFragment,
        footer: footerFragment,
      },
    }),
    { site: fallbackData },
    8000 // 8 segundos timeout
  );
}

// Helper para playground data
export async function getPlaygroundData() {
  return resilientBaseHubQuery(
    () => basehub().query({
      _sys: {
        playgroundInfo: {
          expiresAt: true,
          editUrl: true,
          claimUrl: true,
        },
      },
    }),
    {
      _sys: {
        playgroundInfo: {
          expiresAt: null,
          editUrl: null,
          claimUrl: null,
        },
      },
    },
    5000 // 5 segundos timeout
  );
}

// Helper para metadata de páginas
export async function getPageMetadata(pathname: string) {
  return resilientBaseHubQuery(
    () => basehub().query({
      site: {
        settings: { 
          metadata: { 
            defaultTitle: true, 
            titleTemplate: true, 
            defaultDescription: true 
          } 
        },
        pages: {
          __args: {
            filter: {
              pathname: {
                eq: pathname,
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
    }),
    {
      site: {
        settings: {
          metadata: {
            defaultTitle: "Redust - Agentes Inteligentes",
            titleTemplate: "%s | Redust",
            defaultDescription: "Transformamos tu organización con agentes inteligentes personalizados"
          }
        },
        pages: {
          items: [{
            metadataOverrides: {
              title: "Redust - Agentes Inteligentes",
              description: "Transformamos tu organización con agentes inteligentes personalizados"
            }
          }]
        }
      }
    },
    5000 // 5 segundos timeout
  );
}