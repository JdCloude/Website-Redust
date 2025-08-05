# Redust Website

Sitio web oficial de Redust - Transformamos organizaciones con agentes inteligentes personalizados.

## 🚀 Tecnologías

- **Next.js 15** - Framework React con App Router
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos utilitarios
- **BaseHub** - CMS headless (con sistema de fallback resiliente)
- **Vercel** - Despliegue automático

## 🛠️ Características

- ✅ **Página completamente dinámica** con múltiples secciones
- ✅ **Sistema resiliente** que funciona con o sin BaseHub
- ✅ **Logo personalizado** integrado
- ✅ **Runtime Node.js** para máximo rendimiento
- ✅ **Responsive design** optimizado para móviles

## 🔧 Desarrollo Local

```bash
# Instalar dependencias
npm install

# Ejecutar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build

# Ejecutar en producción
npm start
```

## 📁 Estructura del Proyecto

```
├── app/
│   ├── _sections/          # Componentes de secciones
│   ├── [[...slug]]/        # Página dinámica principal
│   └── layout.tsx          # Layout principal
├── components/             # Componentes reutilizables
├── lib/
│   ├── basehub-fallback.ts # Sistema resiliente para BaseHub
│   └── basehub/            # Configuración y fragmentos de BaseHub
└── public/                 # Assets estáticos (logos, imágenes)
```

## 🌐 Despliegue

El proyecto se despliega automáticamente en Vercel cuando se hace push a la rama `main`.

## 🎯 Secciones Incluidas

- **Hero** - Título principal y call-to-action
- **Features Grid** - Características principales
- **Side Features** - Beneficios detallados
- **Pricing** - Planes y precios
- **Testimonials** - Testimonios de clientes
- **FAQ** - Preguntas frecuentes
- **ROI Calculator** - Calculadora de retorno de inversión
- **Contact** - Formulario de contacto

## 🔧 Variables de Entorno

```bash
# .env.local
BASEHUB_TOKEN=tu_token_de_basehub
```

## 📱 Responsive

El sitio está optimizado para:
- 📱 Móviles (320px+)
- 📱 Tablets (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Pantallas grandes (1440px+)