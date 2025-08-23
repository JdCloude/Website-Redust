"use client";

import { Heading } from "../../../common/heading";
import { Section } from "../../../common/section-wrapper";
import { ButtonLink } from "../../../common/button";
import { Calculator, TrendingUp, DollarSign, Clock, Users, Zap } from "lucide-react";
import { useState } from "react";
import BounceCards from "../../../components/bounce-cards";

export function ROICalculator() {
  const [formData, setFormData] = useState({
    empleados: 10,
    salarioPromedio: 3000000,
    horasRepetitivas: 20,
    procesosAutomatizables: 3,
  });

  const [showResults, setShowResults] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: parseInt(value) || 0,
    });
  };

  const calculateROI = () => {
    const {
      empleados,
      salarioPromedio,
      horasRepetitivas,
      procesosAutomatizables,
    } = formData;

    // Cálculos
    const costoHora = salarioPromedio / 160; // 160 horas mensuales
    const horasAhorradas = (horasRepetitivas * empleados * 0.8); // 80% de automatización
    const ahorroMensual = horasAhorradas * costoHora;
    const ahorroAnual = ahorroMensual * 12;
    const costoImplementacion = procesosAutomatizables * 500000; // 500k por proceso
    const roi = ((ahorroAnual - costoImplementacion) / costoImplementacion) * 100;
    const tiempoRecuperacion = costoImplementacion / ahorroMensual;

    return {
      ahorroMensual: Math.round(ahorroMensual),
      ahorroAnual: Math.round(ahorroAnual),
      costoImplementacion,
      roi: Math.round(roi),
      tiempoRecuperacion: Math.round(tiempoRecuperacion),
      horasAhorradas: Math.round(horasAhorradas),
    };
  };

  const results = calculateROI();

  const handleCalculate = () => {
    setShowResults(true);
  };

  const handleReset = () => {
    setFormData({
      empleados: 10,
      salarioPromedio: 3000000,
      horasRepetitivas: 20,
      procesosAutomatizables: 3,
    });
    setShowResults(false);
  };

  return (
    <Section className="py-24" id="calcular-roi">
      <div className="container mx-auto px-6">
        <Heading>
          <h4>Calculadora de ROI</h4>
        </Heading>
        <p className="text-lg text-center max-w-3xl mx-auto text-[--text-secondary] dark:text-[--dark-text-secondary] mb-12">
          Descubre cuánto puedes ahorrar con la automatización inteligente. Nuestra calculadora te muestra el retorno de inversión real.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Formulario */}
          <div className="bg-[--surface-secondary] dark:bg-[--dark-surface-secondary] p-8 rounded-xl border border-[--border] dark:border-[--dark-border]">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex size-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400">
                <Calculator className="h-5 w-5" />
              </div>
              <h5 className="text-xl font-medium">Configura tu empresa</h5>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Número de empleados
                </label>
                <input
                  type="range"
                  name="empleados"
                  min="1"
                  max="100"
                  value={formData.empleados}
                  onChange={handleChange}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                />
                <div className="flex justify-between text-sm text-[--text-secondary] dark:text-[--dark-text-secondary] mt-1">
                  <span>1</span>
                  <span className="font-medium">{formData.empleados} empleados</span>
                  <span>100</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Salario promedio mensual (COP)
                </label>
                <input
                  type="range"
                  name="salarioPromedio"
                  min="1000000"
                  max="10000000"
                  step="500000"
                  value={formData.salarioPromedio}
                  onChange={handleChange}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                />
                <div className="flex justify-between text-sm text-[--text-secondary] dark:text-[--dark-text-secondary] mt-1">
                  <span>$1M</span>
                  <span className="font-medium">${(formData.salarioPromedio / 1000000).toFixed(1)}M</span>
                  <span>$10M</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Horas semanales en tareas repetitivas
                </label>
                <input
                  type="range"
                  name="horasRepetitivas"
                  min="5"
                  max="40"
                  value={formData.horasRepetitivas}
                  onChange={handleChange}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                />
                <div className="flex justify-between text-sm text-[--text-secondary] dark:text-[--dark-text-secondary] mt-1">
                  <span>5h</span>
                  <span className="font-medium">{formData.horasRepetitivas}h/semana</span>
                  <span>40h</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Procesos automatizables
                </label>
                <input
                  type="range"
                  name="procesosAutomatizables"
                  min="1"
                  max="10"
                  value={formData.procesosAutomatizables}
                  onChange={handleChange}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                />
                <div className="flex justify-between text-sm text-[--text-secondary] dark:text-[--dark-text-secondary] mt-1">
                  <span>1</span>
                  <span className="font-medium">{formData.procesosAutomatizables} procesos</span>
                  <span>10</span>
                </div>
              </div>

              <div className="flex gap-4">
                <ButtonLink
                  onClick={handleCalculate}
                  intent="primary"
                  size="lg"
                  className="flex-1"
                >
                  <Calculator className="h-4 w-4 mr-2" />
                  Calcular ROI
                </ButtonLink>
                <ButtonLink
                  onClick={handleReset}
                  intent="secondary"
                  size="lg"
                >
                  Reiniciar
                </ButtonLink>
              </div>
            </div>
          </div>

          {/* Resultados */}
          <div className="space-y-6">
            {showResults ? (
              <>
                <div className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 p-8 rounded-xl border border-green-200 dark:border-green-800">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex size-12 items-center justify-center rounded-lg bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400">
                      <TrendingUp className="h-6 w-6" />
                    </div>
                    <div>
                      <h5 className="text-xl font-medium">Tu ROI Estimado</h5>
                      <p className="text-sm text-[--text-secondary] dark:text-[--dark-text-secondary]">
                        Basado en tus datos
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 bg-white dark:bg-[--dark-surface-primary] rounded-lg">
                      <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                        {results.roi}%
                      </div>
                      <div className="text-sm text-[--text-secondary] dark:text-[--dark-text-secondary]">
                        ROI Anual
                      </div>
                    </div>
                    <div className="text-center p-4 bg-white dark:bg-[--dark-surface-primary] rounded-lg">
                      <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                        {results.tiempoRecuperacion}
                      </div>
                      <div className="text-sm text-[--text-secondary] dark:text-[--dark-text-secondary]">
                        Meses para recuperar inversión
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Ahorro mensual:</span>
                      <span className="font-medium">${(results.ahorroMensual / 1000000).toFixed(1)}M</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Ahorro anual:</span>
                      <span className="font-medium">${(results.ahorroAnual / 1000000).toFixed(1)}M</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Costo implementación:</span>
                      <span className="font-medium">${(results.costoImplementacion / 1000000).toFixed(1)}M</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Horas ahorradas/mes:</span>
                      <span className="font-medium">{results.horasAhorradas}h</span>
                    </div>
                  </div>
                </div>

                <div className="bg-[--surface-secondary] dark:bg-[--dark-surface-secondary] p-6 rounded-lg border border-[--border] dark:border-[--dark-border]">
                  <h6 className="font-medium mb-3">¿Qué incluye este cálculo?</h6>
                  <ul className="space-y-2 text-sm text-[--text-secondary] dark:text-[--dark-text-secondary]">
                    <li>• 80% de automatización de tareas repetitivas</li>
                    <li>• Reducción de errores humanos</li>
                    <li>• Mejora en la productividad del equipo</li>
                    <li>• Costos de implementación incluidos</li>
                    <li>• Soporte técnico durante 12 meses</li>
                  </ul>
                </div>

                <ButtonLink
                  href="#contacto"
                  intent="primary"
                  size="lg"
                  className="w-full"
                >
                  Solicitar Demo Personalizada
                </ButtonLink>
              </>
            ) : (
              <div className="bg-[--surface-secondary] dark:bg-[--dark-surface-secondary] p-8 rounded-xl border border-[--border] dark:border-[--dark-border] text-center">
                <div className="flex size-16 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400 mx-auto mb-4">
                  <Calculator className="h-8 w-8" />
                </div>
                <h5 className="text-lg font-medium mb-2">Calcula tu ROI</h5>
                <p className="text-sm text-[--text-secondary] dark:text-[--dark-text-secondary]">
                  Completa el formulario y descubre cuánto puedes ahorrar con la automatización inteligente de Redust.
                </p>
                <div className="mt-8 flex justify-center">
                  <BounceCards
                    images={["/bcards/card-1.png", "/bcards/card-2.png", "/bcards/card-3.png"]}
                    containerWidth={520}
                    containerHeight={260}
                    animationDelay={0.8}
                    animationStagger={0.08}
                    easeType="elastic.out(1, 0.6)"
                    enableHover={false}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
} 