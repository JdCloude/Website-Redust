import { Heading } from "@/common/heading"
import { SectionWrapper } from "@/common/section-wrapper"
import type { TestimonialsFragment } from "@/lib/basehub/fragments"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Star, TrendingUp, Clock, DollarSign } from "lucide-react"

export const Testimonials = ({ testimonials }: { testimonials: TestimonialsFragment }) => {
  const clientTestimonials = [
    {
      name: "María González",
      role: "CEO",
      company: "MediTech Solutions",
      content:
        "Los agentes de Redust automatizaron completamente nuestro proceso de facturación. Pasamos de 8 horas diarias de trabajo manual a solo 30 minutos de supervisión. El ROI fue de 400% en el primer año.",
      avatar: "/placeholder.svg?height=40&width=40&text=MG",
      rating: 5,
      metrics: {
        timeSaved: "95%",
        roi: "400%",
        process: "Facturación médica"
      }
    },
    {
      name: "Carlos Mendoza",
      role: "Director de Operaciones",
      company: "LogiFast Colombia",
      content:
        "Nuestros agentes inteligentes optimizan rutas en tiempo real y gestionan 500+ envíos diarios automáticamente. Redujimos costos operativos en 35% y mejoramos la satisfacción del cliente al 98%.",
      avatar: "/placeholder.svg?height=40&width=40&text=CM",
      rating: 5,
      metrics: {
        timeSaved: "90%",
        roi: "250%",
        process: "Logística y rutas"
      }
    },
    {
      name: "Ana Rodríguez",
      role: "Gerente General",
      company: "EduTech Pro",
      content:
        "Los Gems de Redust transformaron nuestra gestión estudiantil. Automatizaron matrículas, calificaciones y comunicación con padres. Nuestros docentes recuperaron 15 horas semanales para enfocarse en la enseñanza.",
      avatar: "/placeholder.svg?height=40&width=40&text=AR",
      rating: 5,
      metrics: {
        timeSaved: "85%",
        roi: "300%",
        process: "Gestión educativa"
      }
    },
  ]

  return (
    <SectionWrapper className="py-24 bg-[--surface-secondary] dark:bg-[--dark-surface-secondary]">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <Heading
            level={2}
            className="mb-4 text-3xl font-bold text-[--text-primary] dark:text-[--dark-text-primary] sm:text-4xl"
          >
            Casos de Éxito Reales
          </Heading>
          <p className="text-lg text-[--text-secondary] dark:text-[--dark-text-secondary]">
            Descubre cómo nuestros agentes inteligentes están transformando organizaciones y generando resultados medibles.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {clientTestimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="border-[--border] bg-[--surface-primary] dark:border-[--dark-border] dark:bg-[--dark-surface-primary] hover:shadow-lg transition-shadow"
            >
              <CardContent className="p-6">
                <div className="mb-4 flex items-center">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <blockquote className="mb-6 text-[--text-secondary] dark:text-[--dark-text-secondary]">
                  "{testimonial.content}"
                </blockquote>
                
                {/* Metrics */}
                <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                  <div className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-2">
                    Resultados obtenidos:
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div>
                      <div className="flex items-center justify-center gap-1 text-xs text-[--text-tertiary] dark:text-[--dark-text-tertiary]">
                        <Clock className="h-3 w-3" />
                        Tiempo
                      </div>
                      <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
                        {testimonial.metrics.timeSaved}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-center gap-1 text-xs text-[--text-tertiary] dark:text-[--dark-text-tertiary]">
                        <DollarSign className="h-3 w-3" />
                        ROI
                      </div>
                      <div className="text-lg font-bold text-green-600 dark:text-green-400">
                        {testimonial.metrics.roi}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-center gap-1 text-xs text-[--text-tertiary] dark:text-[--dark-text-tertiary]">
                        <TrendingUp className="h-3 w-3" />
                        Proceso
                      </div>
                      <div className="text-xs font-medium text-[--text-secondary] dark:text-[--dark-text-secondary]">
                        {testimonial.metrics.process}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center">
                  <Avatar className="mr-3 h-10 w-10">
                    <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
                    <AvatarFallback>
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-[--text-primary] dark:text-[--dark-text-primary]">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-[--text-secondary] dark:text-[--dark-text-secondary]">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
