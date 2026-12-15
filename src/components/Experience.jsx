import React from 'react';
import { BriefcaseBusiness, Calendar, CheckCircle2, ClipboardCheck, Clock, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import RevealOnScroll from './ui/RevealOnScroll';

const PRINCIPAL_EXPERIENCES = [
  {
    role: 'Operario / Subgerente de Turno',
    company: "Dunkin' Donuts — Mallplaza Calama",
    period: 'Sep. 2022 – Ene. 2023',
    duration: 'Experiencia Principal',
    icon: Users,
    highlights: [
      'Coordiné turnos operativos de 7+ personas en HCMFront.',
      'Ejecuté apertura, cierre y cuadratura de caja POS.',
      'Controlé inventarios diarios y mermas asegurando continuidad del servicio.',
    ],
  },
  {
    role: 'Operador Administrativo de Local',
    company: 'Pedro, Juan & Diego — Costanera Center',
    period: 'Abr. 2023 – Jul. 2023',
    duration: 'Experiencia Principal',
    icon: ClipboardCheck,
    highlights: [
      'Validé facturas y órdenes de compra frente a entregas de proveedores.',
      'Controlé inventarios, caja y preparación de depósitos bancarios.',
    ],
  },
  {
    role: 'Operador de Barra y Caja POS',
    company: 'Restobar Delicias — Mallplaza Egaña',
    period: 'Jun. – Dic. 2023',
    duration: 'Experiencia Principal',
    icon: BriefcaseBusiness,
    highlights: [
      'Atendí clientes de alto flujo en barra.',
      'Operé caja POS con conciliación de medios de pago.',
      'Controlé stock de insumos.',
    ],
  },
];

const SEASONAL_EXPERIENCES = [
  {
    role: 'Operador Multifuncional (Reemplazo)',
    company: 'Juan Maestro',
    period: '2025',
    type: 'Reemplazo puntual',
    highlights: [
      'Apoyé la operación de cocina y despacho en horarios de alta demanda.',
      'Ejecuté atención en caja y cumplimiento de estándares de inocuidad.',
    ],
  },
  {
    role: 'Atención y Servicio (Temporada)',
    company: 'Fuente Chilena',
    period: '2024',
    type: 'Apoyo por temporada',
    highlights: [
      'Atendí clientes en salón y barra manteniendo tiempos ágiles de servicio.',
      'Coordiné reposición de insumos y orden de estación durante turnos peak.',
    ],
  },
  {
    role: 'Operador de Local (Reemplazo)',
    company: 'Taco Bell',
    period: '2024',
    type: 'Reemplazo puntual',
    highlights: [
      'Operé línea de preparación y empaque cumpliendo protocolos de calidad.',
      'Apoyé apertura y cierre operativo asegurando limpieza y reposición de stock.',
    ],
  },
  {
    role: 'Anfitrión Feria Laboral INACAP',
    company: 'INACAP',
    period: '2024',
    type: 'Evento puntual',
    highlights: [
      'Orienté a asistentes y postulantes en el recorrido y stands de empresas.',
      'Gestioné registro de participantes y logística operativa durante la jornada.',
    ],
  },
  {
    role: 'Operador de Tienda (Temporada)',
    company: 'Telepizza',
    period: '2023',
    type: 'Apoyo por temporada',
    highlights: [
      'Preparé pedidos y coordiné tiempos de entrega en turnos de fin de semana.',
      'Operé punto de venta y apoyé cierre de caja y control básico de insumos.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experiencia" className="relative py-24 px-6 bg-bg-dark overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <RevealOnScroll className="text-center mb-16">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-accent mb-3">
            Trayectoria
          </p>
          <h2 className="font-sora font-bold text-3xl sm:text-4xl text-text-main">
            Experiencia Laboral
          </h2>
          <p className="text-text-muted mt-3 max-w-2xl mx-auto">
            Experiencia real en operación de locales, control administrativo, gestión de equipos y caja POS bajo exigencia diaria.
          </p>
        </RevealOnScroll>

        <div className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-2.5 w-2.5 rounded-full bg-accent" />
            <h3 className="font-sora font-semibold text-xl sm:text-2xl text-text-main">
              Experiencia Principal
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                Experiencia Adicional por Temporada y Reemplazos
              </h3>
            </div>
            <p className="text-sm text-text-muted mt-2 ml-5">
              Contratos breves, apoyos por temporada alta, eventos puntuales y reemplazos operativos en terreno.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SEASONAL_EXPERIENCES.map((exp, idx) => (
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
        </div>
      </div>
    </section>
  );
}
