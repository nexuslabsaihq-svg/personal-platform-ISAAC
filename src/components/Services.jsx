import React from 'react';
import { ArrowRight, Bot, Briefcase, LineChart, Store } from 'lucide-react';
import RevealOnScroll from './ui/RevealOnScroll';
import MagneticButton from './ui/MagneticButton';

const SERVICES = [
  {
    icon: Bot,
    category: 'IA Aplicada',
    title: 'Automatización de Flujos y Asistentes con IA',
    problem:
      'Tareas administrativas repetitivas, respuestas lentas y documentación dispersa que consumen horas del equipo.',
    execution:
      'Diseño flujos automatizados, prompts estructurados y asistentes operativos con Gemini, Claude y NotebookLM conectados a tus documentos.',
    result:
      'Reducción drástica de tiempos operativos, estandarización de respuestas y equipos enfocados en decisiones de mayor valor.',
    tags: ['Gemini', 'Claude', 'NotebookLM', 'Automatización'],
    color: 'purple',
  },
  {
    icon: LineChart,
    category: 'IA Aplicada',
    title: 'Análisis de Datos y Tableros de Gestión',
    problem:
      'Información de ventas, gastos, inventarios o turnos repartida en planillas aisladas sin visibilidad para decidir a tiempo.',
    execution:
      'Estructuro, limpio y cruzo datos con Excel avanzado y Power BI, creando tableros claros de KPIs comerciales y operativos.',
    result:
      'Control diario en tiempo real, detección temprana de desviaciones y decisiones respaldadas por métricas concretas.',
    tags: ['Excel Avanzado', 'Power BI', 'KPIs', 'Reportes'],
    color: 'accent',
  },
  {
    icon: Briefcase,
    category: 'Administración',
    title: 'Gestión Administrativa & Facturación',
    problem:
      'Desorden en facturas, órdenes de compra, rendiciones y conciliaciones que genera errores contables y atrasos con proveedores.',
    execution:
      'Valido facturas contra entregas y órdenes de compra, ordeno respaldos documentales, controlo caja y preparo depósitos y conciliaciones.',
    result:
      'Trazabilidad administrativa completa, cierres ordenados sin diferencias y respaldo confiable para contabilidad y gerencia.',
    tags: ['Facturación', 'Órdenes de compra', 'Conciliación', 'Respaldo'],
    color: 'gold',
  },
  {
    icon: Store,
    category: 'Operaciones',
    title: 'Operación Comercial & Control de Local',
    problem:
      'Mermas de inventario, descuadres de caja POS, quiebres de stock y falta de coordinación de turnos en la operación diaria.',
    execution:
      'Implemento rutinas de apertura/cierre de caja POS, control diario de stock y mermas, y coordinación operativa de equipos en turno.',
    result:
      'Continuidad operativa sin fricciones, menor merma, cuadratura exacta de medios de pago y mejor experiencia para el cliente.',
    tags: ['Caja POS', 'Inventarios', 'Mermas', 'Turnos'],
    color: 'accent',
  },
];

const COLOR_MAP = {
  accent: {
    icon: 'bg-accent/10 border-accent/30 text-accent',
    tag: 'bg-accent/10 text-accent border-accent/20',
    hover: 'hover:border-accent/50',
    cta: 'text-accent',
  },
  gold: {
    icon: 'bg-gold/10 border-gold/30 text-gold',
    tag: 'bg-gold/10 text-gold border-gold/20',
    hover: 'hover:border-gold/50',
    cta: 'text-gold',
  },
  purple: {
    icon: 'bg-violet-custom/10 border-violet-custom/30 text-violet-custom',
    tag: 'bg-violet-custom/10 text-violet-custom border-violet-custom/20',
    hover: 'hover:border-violet-custom/50',
    cta: 'text-violet-custom',
  },
};

export default function Services() {
  return (
    <section id="servicios" className="py-24 border-t border-border-dark/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <RevealOnScroll>
          <div className="mb-12">
            <p className="font-mono text-xs font-semibold tracking-wider text-accent uppercase mb-2">
              // 04. Servicios
            </p>
            <h2 className="text-3xl sm:text-4xl font-sora font-bold tracking-tight text-text-main mb-3">
              ¿En qué te puedo ayudar?
            </h2>
            <p className="text-text-muted max-w-2xl">
              Soluciones concretas que combinan IA aplicada, análisis de datos y experiencia real en administración y operación de locales.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {SERVICES.map((service, i) => {
            const { icon: Icon } = service;
            const colors = COLOR_MAP[service.color];
            return (
              <RevealOnScroll key={service.title} delay={i * 0.08}>
                <div
                  className={`h-full rounded-2xl border border-border-dark bg-bg-card/80 p-6 flex flex-col justify-between gap-5 transition-colors ${colors.hover}`}
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className={`p-3 rounded-xl border ${colors.icon}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className={`text-[11px] font-mono px-2.5 py-1 rounded-full border ${colors.tag}`}>
                        {service.category}
                      </span>
                    </div>

                    <h3 className="font-sora font-semibold text-xl text-text-main">
                      {service.title}
                    </h3>

                    <div className="space-y-3 pt-1 text-sm leading-relaxed">
                      <div>
                        <p className="font-semibold text-text-main">Qué problema resuelvo:</p>
                        <p className="text-text-muted mt-0.5">{service.problem}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-text-main">Cómo lo ejecuto:</p>
                        <p className="text-text-muted mt-0.5">{service.execution}</p>
                      </div>
                      <div>
                        <p className={`font-semibold ${colors.cta}`}>Qué resultado concreto obtiene la empresa:</p>
                        <p className="text-text-muted mt-0.5">{service.result}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-3 border-t border-border-dark/60">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`text-xs font-mono px-2.5 py-1 rounded-full border ${colors.tag}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>

        <RevealOnScroll>
          <div className="flex justify-center">
           <MagneticButton><a href="#contact" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent hover:bg-accent/90 text-bg-dark font-semibold text-sm transition-colors">Conversemos sobre tu proyecto<ArrowRight className="w-4 h-4" /></a></MagneticButton>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
