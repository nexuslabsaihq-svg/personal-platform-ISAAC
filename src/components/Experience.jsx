import React from 'react';
import { BriefcaseBusiness, Calendar, CheckCircle2, Clock, Users, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import RevealOnScroll from './ui/RevealOnScroll';

const PRINCIPAL_EXPERIENCES = [
  {
    role: 'Operario / Subgerente de Turno',
    company: "Dunkin' — Alimentos Arauco Ltda., Calama",
    period: 'Sep. 2022 – Ene. 2023',
    duration: 'Experiencia principal',
    icon: Users,
    highlights: [
      'Operación de sala y barra en un local de alto tráfico, con apertura, cierre y control de orden.',
      'Cuadratura de caja POS y control de efectivo al cierre de turno.',
      'Control diario de inventarios y mermas para sostener la continuidad del servicio.',
      'Atención a clientes y apoyo en la coordinación del turno.',
    ],
  },
  {
    role: 'Operador de Barra y Caja POS',
    company: 'Restobar Delicias — Cuatro SpA, Mallplaza Egaña',
    period: 'Jun. – Dic. 2023',
    duration: 'Experiencia principal',
    icon: BriefcaseBusiness,
    highlights: [
      'Atención de clientes de alto flujo en barra y servicio.',
      'Operación de caja POS con conciliación de medios de pago.',
      'Control de stock de insumos y reposición durante el turno.',
      'Apoyo en apertura y cierre de local con checklist operativo.',
    ],
  },
];

const CONTRATOS_BREVES = [
  {
    role: 'Operador Multifuncional (Reemplazo)',
    company: 'Retail y gastronomía (reemplazos puntuales)',
    period: '2024 – 2025',
    type: 'Reemplazo puntual',
    highlights: [
      'Cobertura de turnos en alta demanda con operación de barra, caja y atención al cliente.',
      'Apoyo en apertura/cierre, reposición de insumos y cumplimiento de protocolos.',
    ],
  },
  {
    role: 'Atención y Servicio (Temporada)',
    company: 'Retail y servicios (temporadas altas)',
    period: '2023 – 2025',
    type: 'Apoyo por temporada',
    highlights: [
      'Atención de clientes y apoyo en estaciones de servicio durante picos de tráfico.',
      'Coordinación de reposición y orden de estación en turnos de fin de semana.',
    ],
  },
  {
    role: 'Anfitrión — Feria Laboral INACAP',
    company: 'INACAP (evento puntual)',
    period: '2024',
    type: 'Evento puntual',
    highlights: [
      'Orientación de asistentes y postulantes en stands y recorrido de empresas.',
      'Apoyo en registro de participantes y logística operativa de la jornada.',
    ],
  },
  {
    role: 'Honorarios 2024',
    company: 'Gravita SpA · INACAP Feria Laboral · Ladera Sur · Efood SpA',
    period: '2024',
    type: 'Contratos de honorarios',
    highlights: [
      'Apoyo operativo y administrativo puntual para organizaciones distintas.',
      'Ejecución de tareas según alcance y jornada definida por cada contrato.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 px-6 bg-bg-dark overflow-hidden scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        <RevealOnScroll className="text-center mb-16">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-accent mb-3">
            Trayectoria
          </p>
          <h2 className="font-sora font-bold text-3xl sm:text-4xl text-text-main">
            Experiencia Laboral
          </h2>
          <p className="text-text-muted mt-3 max-w-2xl mx-auto">
            Operación de locales y control administrativo en entornos de alto flujo, con
            contratos breves y reemplazos separados de la experiencia principal.
          </p>
        </RevealOnScroll>

        <div className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-2.5 w-2.5 rounded-full bg-accent" />
            <h3 className="font-sora font-semibold text-xl sm:text-2xl text-text-main">
              Experiencia Principal
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PRINCIPAL_EXPERIENCES.map((exp, idx) => {
              const Icon = exp.icon;
              return (
                <motion.article
                  key={exp.company}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="rounded-2xl border border-border-dark bg-bg-card/80 p-6 flex flex-col gap-4 hover:border-accent/40 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="p-2.5 rounded-xl bg-accent/10 border border-accent/20 text-accent shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-text-muted bg-bg-dark/70 border border-border-dark px-2.5 py-1 rounded-full">
                      <Calendar className="w-3.5 h-3.5 text-accent" />
                      {exp.period}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-sora font-semibold text-lg text-text-main">
                      {exp.role}
                    </h4>
                    <p className="text-sm text-accent font-medium mt-1">
                      {exp.company}
                    </p>
                  </div>

                  <ul className="space-y-2.5 pt-2 border-t border-border-dark/70">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-text-muted leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        </div>

        <div>
          <div className="mb-6">
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
              <h3 className="font-sora font-semibold text-xl sm:text-2xl text-text-main">
                Contratos Breves y Reemplazos
              </h3>
            </div>
            <p className="text-sm text-text-muted mt-2 ml-5">
              Resumen de exposición operativa: 38 cotizaciones previsionales en 17
              razones sociales entre octubre de 2020 y agosto de 2025, en retail,
              gastronomía y servicios. Incluye contratos de honorarios de 2024.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CONTRATOS_BREVES.map((exp, idx) => (
              <motion.article
                key={`${exp.company}-${exp.period}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="rounded-xl border border-border-dark bg-bg-card/50 p-5 flex flex-col gap-3 hover:border-accent/35 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="font-sora font-semibold text-base text-text-main">
                      {exp.company}
                    </h4>
                    <p className="text-xs text-accent font-medium">{exp.role}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-text-muted bg-bg-dark/70 border border-border-dark px-2.5 py-0.5 rounded-full">
                      <Clock className="w-3 h-3 text-accent" />
                      {exp.period} · {exp.type}
                    </span>
                  </div>
                </div>

                <ul className="space-y-1.5 pt-2 border-t border-border-dark/60">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-text-muted leading-relaxed">
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent/80 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-xl border border-gold/30 bg-gold/5 p-4">
            <FileText className="w-4 h-4 text-gold shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
              <span className="font-semibold text-text-main">Nota de transparencia:</span>{' '}
              la práctica con el ERP HCMFRONT se realizó como práctica académica en
              Gestión de Personas (APGP01, nota 6,7), no como herramienta usada en los
              locales de operación principal.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}