"use client";

import { Heading } from "../../../common/heading";
import { Section } from "../../../common/section-wrapper";
import { ButtonLink } from "../../../common/button";
import { Input } from "../../../common/input";
import { LabeledInput } from "../../../components/labeled-input";
import { Select } from "../../../components/select";
import { TrackedButtonLink } from "../../../components/tracked-button";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [formData, setFormData] = useState({
    nombre: "",
    empresa: "",
    email: "",
    telefono: "",
    industria: "",
    mensaje: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí se implementaría la lógica de envío del formulario
    console.log("Formulario enviado:", formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        nombre: "",
        empresa: "",
        email: "",
        telefono: "",
        industria: "",
        mensaje: "",
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const industrias = [
    "Selecciona tu industria",
    "Salud",
    "Gobierno",
    "Industria",
    "Educación",
    "Retail",
    "Finanzas",
    "Tecnología",
    "Otro"
  ];

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "hola@redust.co",
      description: "Respuesta en 24 horas"
    },
    {
      icon: Phone,
      title: "Teléfono",
      value: "+57 300 123 4567",
      description: "Lun-Vie 8AM-6PM"
    },
    {
      icon: MapPin,
      title: "Ubicación",
      value: "Bogotá, Colombia",
      description: "Oficina principal"
    },
    {
      icon: Clock,
      title: "Horarios",
      value: "24/7 Soporte",
      description: "Para clientes activos"
    }
  ];

  return (
    <Section className="py-24" id="contacto">
      <div className="container mx-auto px-6">
        <Heading>
          <h4>¿Listo para Transformar tu Organización?</h4>
        </Heading>
        <p className="text-lg text-center max-w-3xl mx-auto text-[--text-secondary] dark:text-[--dark-text-secondary] mb-12">
          Cuéntanos sobre tus desafíos y te ayudaremos a diseñar la solución de automatización perfecta para tu empresa.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Formulario */}
          <div className="bg-[--surface-secondary] dark:bg-[--dark-surface-secondary] p-8 rounded-xl border border-[--border] dark:border-[--dark-border]">
            {isSubmitted ? (
              <div className="text-center py-8">
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h5 className="text-xl font-medium mb-2">¡Mensaje Enviado!</h5>
                <p className="text-[--text-secondary] dark:text-[--dark-text-secondary]">
                  Gracias por contactarnos. Nos pondremos en contacto contigo en las próximas 24 horas.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <LabeledInput
                    label="Nombre completo *"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                  />
                  <LabeledInput
                    label="Empresa *"
                    name="empresa"
                    value={formData.empresa}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <LabeledInput
                    label="Email *"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                  <LabeledInput
                    label="Teléfono"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Industria *
                  </label>
                  <Select
                    name="industria"
                    value={formData.industria}
                    onChange={handleChange}
                    required
                  >
                    {industrias.map((industria) => (
                      <option key={industria} value={industria}>
                        {industria}
                      </option>
                    ))}
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Cuéntanos sobre tu proyecto *
                  </label>
                  <textarea
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-3 py-2 border border-[--border] dark:border-[--dark-border] rounded-lg bg-[--surface-primary] dark:bg-[--dark-surface-primary] text-[--text-primary] dark:text-[--dark-text-primary] focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Describe los procesos que te gustaría automatizar, el tamaño de tu equipo, y cualquier desafío específico que enfrentes..."
                    required
                  />
                </div>

                <TrackedButtonLink
                  type="submit"
                  intent="primary"
                  name="contact_form_submit"
                  size="lg"
                  className="w-full"
                >
                  <Send className="h-4 w-4 mr-2" />
                  Solicitar Demo Personalizada
                </TrackedButtonLink>
              </form>
            )}
          </div>

          {/* Información de contacto */}
          <div className="space-y-8">
            <div>
              <h5 className="text-xl font-medium mb-4">Información de Contacto</h5>
              <div className="space-y-4">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon;
                  return (
                    <div key={index} className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        <div className="flex size-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400">
                          <IconComponent className="h-5 w-5" />
                        </div>
                      </div>
                      <div>
                        <h6 className="font-medium text-[--text-primary] dark:text-[--dark-text-primary]">
                          {info.title}
                        </h6>
                        <p className="text-[--text-primary] dark:text-[--dark-text-primary] font-medium">
                          {info.value}
                        </p>
                        <p className="text-sm text-[--text-secondary] dark:text-[--dark-text-secondary]">
                          {info.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-[--surface-secondary] dark:bg-[--dark-surface-secondary] p-6 rounded-lg border border-[--border] dark:border-[--dark-border]">
              <h6 className="font-medium mb-3">¿Por qué elegir Redust?</h6>
              <ul className="space-y-2 text-sm text-[--text-secondary] dark:text-[--dark-text-secondary]">
                <li>• Implementación en 2-8 semanas</li>
                <li>• Garantía de ROI en 6 meses</li>
                <li>• Soporte técnico especializado</li>
                <li>• Soluciones personalizadas</li>
                <li>• Seguridad y confidencialidad</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
} 