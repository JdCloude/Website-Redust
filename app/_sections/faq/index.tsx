import { Heading } from "../../../common/heading";
import { Section } from "../../../common/section-wrapper";
import { headingFragment } from "../../../lib/basehub/fragments";
import { fragmentOn } from "basehub";

export const faqFragment = fragmentOn("FaqComponent", {
  heading: headingFragment,
  questions: {
    items: {
      _analyticsKey: true,
      _title: true,
      answer: true,
    },
  },
});

export type Faq = fragmentOn.infer<typeof faqFragment>;

export function Faq(faq: Faq) {
  const redustFaqs = [
    {
      _title: "¿Qué son los 'Gems' y cómo funcionan?",
      answer: "Los 'Gems' son nuestros agentes inteligentes personalizados que se integran en tus sistemas existentes para automatizar tareas repetitivas. Funcionan 24/7, aprenden de tus procesos y toman decisiones basadas en reglas predefinidas sin necesidad de supervisión constante."
    },
    {
      _title: "¿Cuánto tiempo toma implementar la automatización?",
      answer: "La implementación varía según la complejidad: desde 2 semanas para procesos simples hasta 8 semanas para automatizaciones complejas. Nuestro enfoque ágil nos permite entregar valor incremental desde el primer sprint."
    },
    {
      _title: "¿Qué sistemas pueden integrar los agentes?",
      answer: "Nuestros agentes se integran con Google Workspace, Notion, CRMs, WhatsApp, Slack, bases de datos empresariales y cualquier sistema con API. Si no tiene API, creamos conectores personalizados."
    },
    {
      _title: "¿Cómo garantizan la seguridad de nuestros datos?",
      answer: "Implementamos encriptación end-to-end, gestión granular de permisos y cumplimiento con normativas de privacidad. Los agentes operan en entornos seguros y auditables, manteniendo la confidencialidad de tu información."
    },
    {
      _title: "¿Qué ROI puedo esperar de la automatización?",
      answer: "Nuestros clientes ven un retorno de inversión promedio de 3x en los primeros 6 meses. Esto incluye ahorro en tiempo (hasta 95%), reducción de errores (99% precisión) y liberación de recursos para actividades estratégicas."
    },
    {
      _title: "¿Los agentes pueden aprender y mejorar con el tiempo?",
      answer: "Sí, nuestros agentes incorporan aprendizaje adaptativo. Analizan patrones, optimizan procesos y evolucionan basándose en feedback y nuevas interacciones, mejorando continuamente su eficiencia."
    },
    {
      _title: "¿Qué pasa si necesito cambios o nuevas funcionalidades?",
      answer: "Ofrecemos soporte continuo y actualizaciones. Los agentes son modulares y escalables, permitiendo agregar nuevas capacidades sin interrumpir operaciones existentes. Incluimos capacitación para tu equipo."
    },
    {
      _title: "¿Cómo se adaptan a mi industria específica?",
      answer: "Cada agente se configura específicamente para tu contexto, vocabulario y procesos. Tenemos experiencia en salud, gobierno, industria, educación y retail, con soluciones especializadas para cada sector."
    }
  ];

  return (
    <Section>
      <Heading {...faq.heading}>
        <h4>Preguntas Frecuentes sobre Automatización</h4>
      </Heading>
      <p className="text-lg text-center max-w-3xl text-[--text-secondary] dark:text-[--dark-text-secondary] mb-8">
        Resolvemos las dudas más comunes sobre nuestros agentes inteligentes y el proceso de automatización.
      </p>
      <ul className="mx-auto flex w-full grid-cols-2 flex-col place-content-start items-start gap-8 self-stretch lg:grid lg:gap-14 lg:px-24">
        {redustFaqs.map((question, index) => (
          <li key={index} className="flex flex-col gap-1.5">
            <p className="font-medium leading-relaxed tracking-tighter sm:text-lg">
              {question._title}
            </p>
            <p className="text-sm leading-relaxed tracking-tight text-[--text-tertiary] dark:text-[--dark-text-tertiary] sm:text-base">
              {question.answer}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
