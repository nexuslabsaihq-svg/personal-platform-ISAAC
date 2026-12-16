import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ChevronDown, MapPin, Calendar, Briefcase, GraduationCap, Award, Code2, Globe, ArrowLeft, Download, CheckCircle2, ExternalLink, FileText } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

// ─── Datos del CV Maestro Dic 2026 ───────────────────────────────────────────

const CV_META = {
  name: 'Isaac Patricio Pastén Díaz',
  title: 'Egresado de Ingeniería en Administración de Empresas (Defensa Aprobada) · TNS en Administración',
  location: 'Santiago, Región Metropolitana, Chile',
  availability: 'Práctica Profesional (360h) · Disponible',
  github: 'https://github.com/nexuslabsaihq-svg',
  linkedin: 'https://www.linkedin.com/in/isaac-patricio-diaz-14041b3b3',
};

const CV_MAESTROS = [
  {
    label: 'CV Maestro Completo (Dic 2026)',
    subtitle: 'Versión integral con trayectoria, proyectos y certificaciones',
    url: 'https://drive.google.com/file/d/1MCwkFS7wPNumVJsrsBPL-7EeXfWvV_KT/view?usp=drivesdk',
    primary: true,
  },
  {
    label: 'CV Maestro Práctica Profesional 360h',
    subtitle: 'Enfocado en práctica profesional, gestión y soporte administrativo',
    url: 'https://drive.google.com/file/d/1Waxiinh6BDKvYUyeu9DE4j45L-8qf370/view?usp=drivesdk',
    primary: false,
  },
];

const CV_POR_AREA = [
  {
    id: 'administracion',
    label: 'Administración y Gestión',
    description: 'Control administrativo, ERP Defontana/HCMFront, procesos y gestión operativa.',
    url: 'https://drive.google.com/file/d/1TVdZKreRzsx9tVbGS4ieJHIf5ezCMqh_/view?usp=drivesdk',
  },
  {
    id: 'rrhh',
    label: 'Recursos Humanos y Remuneraciones',
    description: 'Remuneraciones, Previred, turnos en HCMFront y coordinación de equipos.',
    url: 'https://drive.google.com/file/d/1sj-wKc2Ni3wS9Zg3QNyhsMqFgZuWkLNg/view?usp=drivesdk',
  },
  {
    id: 'finanzas',
    label: 'Finanzas y Control de Gestión',
    description: 'Cuadraturas de caja, facturación, costos marginales y KPIs financieros.',
    url: 'https://drive.google.com/file/d/1vPsHQX5hq7MitaHDQv3LhZXOYd35yy-6/view?usp=drivesdk',
  },
  {
    id: 'ventas',
    label: 'Ventas, Retail y Atención al Cliente',
    description: 'Operación de locales de alto flujo, caja POS, venta sugerida y servicio.',
    url: 'https://drive.google.com/file/d/1TGy8AX6ZvKoEFlvp0HrTUmqrLG1pbMNC/view?usp=drivesdk',
  },
];

const RESUMEN = `Egresado de Ingeniería en Administración de Empresas en INACAP (defensa de título aprobada, Dic. 2026) y Técnico de Nivel Superior en Administración de Empresas titulado con promedio 5,9 (2° lugar de cohorte). Experiencia operativa y administrativa en retail gastronómico de alto flujo (Dunkin', Pedro, Juan & Diego y Restobar Delicias), liderando turnos de 7+ personas, cuadraturas de caja POS, validación de facturas y control de inventarios. Manejo de ERP Defontana, HCMFront y 8 certificaciones INACAP, complementado con desarrollo de soluciones tecnológicas propias como Finance Nexus, Dante AI Core y diagnóstico empresarial en Sensitel.`;

const EXPERIENCIA = [
  {
    role: 'Operador de Barra y Caja POS',
    company: 'Restobar Delicias · Mallplaza Egaña',
    period: 'Jun. 2023 — Dic. 2023',
    type: 'Experiencia laboral',
    description: 'Operación integral de barra en entorno de alto flujo, atención de clientes, gestión de caja POS y apertura/cierre de local mediante checklist operativo.',
    highlights: [
      'Gestión de caja POS y conciliación de medios de pago',
      'Apertura y cierre de local con control de orden y stock de insumos',
      'Venta sugerida bajo presión de alto flujo de clientes',
    ],
  },
  {
    role: 'Operador Administrativo de Local',
    company: 'Pedro, Juan & Diego · Costanera Center',
    period: 'Abr. 2023 — Jul. 2023',
    type: 'Experiencia laboral',
    description: 'Soporte administrativo y operativo de local en centro comercial de alto tráfico, asegurando control documental, inventarios y flujo de caja.',
    highlights: [
      'Validación de facturas y órdenes de compra frente a entregas de proveedores',
      'Control de inventarios, caja y preparación de depósitos bancarios',
      'Apoyo en cumplimiento de estándares operativos y trazabilidad administrativa',
    ],
  },
  {
    role: 'Operario / Subgerente de Turno',
    company: "Dunkin' · Mallplaza Calama",
    period: 'Sep. 2022 — Ene. 2023',
    type: 'Experiencia laboral',
    description: 'Coordinación de operaciones diarias de sala y barra, con responsabilidad directa sobre equipos de trabajo, cierres de caja, inventario y cumplimiento de procedimientos.',
    highlights: [
      'Coordinación de turnos operativos de 7+ colaboradores en HCMFront',
      'Apertura, cierre y cuadratura de caja POS y control de efectivo',
      'Control diario de inventarios, mermas y continuidad del servicio',
    ],
  },
  {
    role: 'Consultor / Diagnóstico Empresarial (Proyecto de Título)',
    company: 'Sensitel · Diagnóstico Empresarial INACAP',
    period: 'Sep. 2026 — Dic. 2026',
    type: 'Proyecto aplicado',
    description: 'Diagnóstico organizacional, estratégico y financiero integral (PESTEL, 5 Fuerzas de Porter, FODA cruzado) y estructura de costos marginales para empresa de telecomunicaciones.',
    highlights: [
      'Estructuración de costos marginales y propuesta estratégica "Sensitel Control y Escala"',
      'Identificación de brechas operativas y cuellos de botella administrativos',
      'Defensa aprobada ante comisión de Ingeniería en Administración de Empresas',
    ],
  },
  {
    role: 'Fundador & Desarrollador',
    company: 'Finance Nexus',
    companyUrl: 'https://finance-nexus.vercel.app',
    period: '2025 — Presente',
    type: 'Proyecto propio',
    description: 'ERP SaaS financiero adaptado a la normativa chilena (SII / Previred) orientado a PYMEs para control de liquidez, remuneraciones y métricas operativas.',
    highlights: [
      'Stack productivo: React, Firebase y Gemini API',
      'Automatización de reportes, flujo de caja y obligaciones SII/Previred',
      'Diseño mobile-first enfocado en control de gestión PYME',
    ],
  },
  {
    role: 'Arquitecto de Sistemas Multi-Agente',
    company: 'Dante AI Core / La Casa de Dante',
    companyUrl: 'https://github.com/isaacipp1709-cloud',
    period: '2025 — Presente',
    type: 'Proyecto propio',
    description: 'Arquitectura multi-agente orientada a automatización inteligente de flujos operativos, análisis documental y orquestación de tareas.',
    highlights: [
      'Orquestación de agentes especializados con IA aplicada',
      'Reducción de tareas repetitivas de coordinación y seguimiento operativo',
      'Integración práctica en flujos administrativos y de productividad',
    ],
  },
];

const EDUCACION = [
  {
    degree: 'Ingeniería en Administración de Empresas',
    institution: 'INACAP — Instituto Profesional, Sede Ñuñoa',
    period: '2023 — Dic. 2026 · Egresado (Defensa aprobada)',
    nota: 'Defensa aprobada',
    highlights: [
      'Egresado con defensa de título aprobada (Dic. 2026)',
      'Formación en control de gestión, finanzas corporativas y ERP Defontana',
    ],
  },
  {
    degree: 'Técnico de Nivel Superior en Administración de Empresas',
    institution: 'INACAP — Centro de Formación Técnica',
    period: 'Titulado · Certificado de egreso: Ene. 2025',
    nota: '5,9 / 7,0 — 2° lugar de cohorte',
    highlights: [
      'Promedio 5,9 y 2° lugar de promoción',
      '8 certificaciones técnicas INACAP y formación práctica en ERP (Defontana / HCMFront)',
    ],
  },
];

const SKILLS_CV = [
  { name: 'Excel / Google Sheets', level: 75, category: 'Herramientas' },
  { name: 'Defontana ERP', level: 70, category: 'Herramientas' },
  { name: 'HCMFront', level: 75, category: 'Herramientas' },
  { name: 'Power BI', level: 45, category: 'Herramientas' },
  { name: 'Gestión de Equipos', level: 85, category: 'Blandas' },
  { name: 'Atención al Cliente', level: 90, category: 'Blandas' },
  { name: 'IA Aplicada (Gemini / Claude)', level: 80, category: 'Tecnología' },
  { name: 'React / Vite', level: 65, category: 'Tecnología' },
  { name: 'BPMN 2.0', level: 60, category: 'Metodologías' },
  { name: 'Prompt Engineering', level: 80, category: 'Tecnología' },
];

const CERTS_CV = [
  { title: 'Business Analytics', year: 'Nov. 2024', number: '11462629' },
  { title: 'Analista de Gestión Administrativo', year: 'Nov. 2024', number: '11462618' },
  { title: 'Asistente Administrativo', year: '27-07-2024', number: '102636108' },
  { title: 'Asistente Tributario', year: 'Nov. 2024', number: '11462626' },
  { title: 'Asistente en Marketing', year: 'Nov. 2024', number: '11462623' },
  { title: 'Compras Públicas', year: 'Nov. 2024', number: '11462632' },
  { title: 'Administración de la Emergencia', year: 'Nov. 2024', number: '11462608' },
  { title: 'Asistente en Remuneraciones', year: '23-12-2023', number: '9772292' },
];

const IDIOMAS_CV = [
  { lang: 'Español', level: 'Nativo', flag: '🇨🇱' },
  { lang: 'Inglés', level: 'Intermedio (B1)', flag: '🇬🇧' },
  { lang: 'Francés', level: 'Básico (A2)', flag: '🇫🇷' },
];

// ─── Componentes ─────────────────────────────────────────────────────────────

function AccordionSection({ title, icon: Icon, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-[#262C3A] rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 bg-[#151A24] hover:bg-[#1a2030] transition-colors text-left group"
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          <Icon size={18} className="text-[#6B9BFF]" />
          <span className="font-sora font-semibold text-[#F5F6F8] group-hover:text-white transition-colors">
            {title}
          </span>
        </div>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown size={16} className="text-[#A8AFC0]" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="px-6 py-5 bg-[#0B0E14] border-t border-[#262C3A]">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function AnimatedSkillBar({ name, level, category, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const reducedMotion = useReducedMotion();

  const catColor = {
    'Herramientas': '#6B9BFF',
    'Blandas': '#E5C158',
    'Tecnología': '#9B7FFF',
    'Metodologías': '#4ADE80',
  }[category] ?? '#6B9BFF';

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-sm text-[#F5F6F8]">{name}</span>
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#151A24] border border-[#262C3A] text-[#A8AFC0]">
            {category}
          </span>
        </div>
        <span className="text-xs font-mono text-[#A8AFC0]">{level}%</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-[#151A24] border border-[#262C3A] overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: catColor }}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={reducedMotion ? { duration: 0 } : { duration: 1.2, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
      </div>
    </div>
  );
}

// ─── Página principal ─────────────────────────────────────────────────────────

export default function CVPage() {
  const [selectedAreaId, setSelectedAreaId] = useState(CV_POR_AREA[0].id);
  const selectedArea = CV_POR_AREA.find((a) => a.id === selectedAreaId) ?? CV_POR_AREA[0];

  return (
    <div className="min-h-screen bg-[#0B0E14] font-inter">
      {/* Header del CV */}
      <div className="border-b border-[#262C3A] bg-[#151A24]/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-sm text-[#A8AFC0] hover:text-[#F5F6F8] transition-colors"
          >
            <ArrowLeft size={14} />
            Volver al portafolio
          </a>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-[#A8AFC0]">CV Maestro Dic 2026 — Actualizado</span>
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          </div>
        </div>
      </div>

      {/* Contenido */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-6">
        {/* Cabecera del CV */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="p-8 rounded-3xl bg-[#151A24] border border-[#262C3A] relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#6B9BFF]/5 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-start gap-6">
            <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-[#6B9BFF]/40 shrink-0">
              <img src="/images/profile.jpg" alt="Isaac Pastén" className="w-full h-full object-cover" />
            </div>

            <div className="flex-1">
              <h1 className="font-sora font-bold text-2xl sm:text-3xl text-[#F5F6F8] mb-1">
                {CV_META.name}
              </h1>
              <p className="text-[#A8AFC0] mb-4">{CV_META.title}</p>

              <div className="flex flex-wrap gap-3">
                <div className="inline-flex items-center gap-1.5 text-xs text-[#A8AFC0]">
                  <MapPin size={12} className="text-[#6B9BFF]" />
                  {CV_META.location}
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs text-emerald-400">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {CV_META.availability}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mt-4">
                <a href={CV_META.github} target="_blank" rel="noreferrer"
                  className="text-xs text-[#6B9BFF] hover:underline">GitHub</a>
                <a href={CV_META.linkedin} target="_blank" rel="noreferrer"
                  className="text-xs text-[#6B9BFF] hover:underline">LinkedIn</a>
                <a href="/#contact"
                  className="text-xs text-[#6B9BFF] hover:underline">Contacto directo →</a>
                <a href="/centro-estrategia"
                  className="text-xs text-[#6B9BFF] hover:underline">Centro de Estrategia & 6 Anexos</a>
              </div>
            </div>

            <div className="shrink-0 text-center">
              <div className="text-3xl font-sora font-bold text-[#E5C158]">5,9</div>
              <div className="text-xs text-[#A8AFC0] mt-0.5">Nota TNS</div>
              <div className="text-[10px] font-mono text-[#E5C158] mt-0.5">2° Lugar · Defensa aprobada</div>
            </div>
          </div>

          {/* Descarga CV Maestro + Selector por Área */}
          <div className="relative z-10 mt-6 pt-6 border-t border-[#262C3A] space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CV_MAESTROS.map((cv) => (
                <a
                  key={cv.url}
                  href={cv.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`flex items-center justify-between gap-3 p-4 rounded-2xl border transition-all ${
                    cv.primary
                      ? 'bg-[#6B9BFF]/15 border-[#6B9BFF]/40 hover:border-[#6B9BFF] text-[#F5F6F8]'
                      : 'bg-[#0B0E14] border-[#262C3A] hover:border-emerald-400/50 text-[#F5F6F8]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <Download size={15} className={cv.primary ? 'text-[#6B9BFF] shrink-0' : 'text-emerald-400 shrink-0'} />
                      <span className="truncate">{cv.label}</span>
                    </div>
                    <p className="text-xs text-[#A8AFC0] mt-1">{cv.subtitle}</p>
                  </div>
                  <ExternalLink size={14} className="text-[#A8AFC0] shrink-0" />
                </a>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-[#0B0E14] border border-[#262C3A] space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <FileText size={15} className="text-[#E5C158]" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#F5F6F8]">
                    Descarga de CV por Área (Dic 2026)
                  </span>
                </div>
                <a
                  href={selectedArea.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E5C158]/15 border border-[#E5C158]/40 text-xs font-semibold text-[#E5C158] hover:bg-[#E5C158]/25 transition-colors"
                >
                  <Download size={13} />
                  Descargar {selectedArea.label}
                  <ExternalLink size={12} />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {CV_POR_AREA.map((area) => {
                  const active = area.id === selectedArea.id;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => setSelectedAreaId(area.id)}
                      className={`text-left px-3 py-2.5 rounded-xl border text-xs transition-all ${
                        active
                          ? 'bg-[#151A24] border-[#6B9BFF] text-[#F5F6F8] font-semibold'
                          : 'bg-[#151A24]/50 border-[#262C3A] text-[#A8AFC0] hover:border-[#6B9BFF]/40 hover:text-[#F5F6F8]'
                      }`}
                    >
                      {area.label}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-[#A8AFC0]">{selectedArea.description}</p>
            </div>
          </div>
        </motion.div>

        {/* Secciones acordeón */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="space-y-3"
        >
          {/* Resumen */}
          <AccordionSection title="Resumen Profesional" icon={Briefcase} defaultOpen>
            <p className="text-[#A8AFC0] leading-relaxed">{RESUMEN}</p>
          </AccordionSection>

          {/* Experiencia */}
          <AccordionSection title="Experiencia y Proyectos Aplicados" icon={Briefcase} defaultOpen>
            <div className="space-y-8">
              {EXPERIENCIA.map((exp, i) => (
                <div key={i} className="relative pl-6 border-l-2 border-[#262C3A]">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-[#6B9BFF]/30 border-2 border-[#6B9BFF]" />
                  <div className="mb-1">
                    <h3 className="font-sora font-semibold text-[#F5F6F8]">{exp.role}</h3>
                    <div className="flex flex-wrap items-center gap-3 mt-1">
                      {exp.companyUrl ? (
                        <a href={exp.companyUrl} target="_blank" rel="noreferrer"
                          className="text-sm text-[#6B9BFF] hover:underline">{exp.company}</a>
                      ) : (
                        <span className="text-sm text-[#A8AFC0]">{exp.company}</span>
                      )}
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#151A24] border border-[#262C3A] text-[#A8AFC0]">
                        {exp.type}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-[#A8AFC0] mt-1">
                      <Calendar size={11} />
                      {exp.period}
                    </div>
                  </div>
                  <p className="text-sm text-[#A8AFC0] leading-relaxed mt-3 mb-3">{exp.description}</p>
                  <ul className="space-y-1">
                    {exp.highlights.map((h, j) => (
                      <li key={j} className="flex items-start gap-2 text-xs text-[#A8AFC0]">
                        <CheckCircle2 size={12} className="text-[#6B9BFF] mt-0.5 shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </AccordionSection>

          {/* Educación */}
          <AccordionSection title="Educación" icon={GraduationCap} defaultOpen>
            <div className="space-y-6">
              {EDUCACION.map((edu, i) => (
                <div key={i} className="relative pl-6 border-l-2 border-[#262C3A]">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-[#E5C158]/30 border-2 border-[#E5C158]" />
                  <h3 className="font-sora font-semibold text-[#F5F6F8]">{edu.degree}</h3>
                  <p className="text-sm text-[#A8AFC0] mt-0.5">{edu.institution}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-1">
                    <span className="text-xs text-[#A8AFC0] flex items-center gap-1">
                      <Calendar size={11} /> {edu.period}
                    </span>
                    <span className="text-xs font-mono text-[#E5C158]">{edu.nota}</span>
                  </div>
                  <ul className="mt-3 space-y-1">
                    {edu.highlights.map((h, j) => (
                      <li key={j} className="flex items-start gap-2 text-xs text-[#A8AFC0]">
                        <CheckCircle2 size={12} className="text-[#E5C158] mt-0.5 shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </AccordionSection>

          {/* Habilidades */}
          <AccordionSection title="Habilidades" icon={Code2}>
            <div className="space-y-4">
              {SKILLS_CV.map((s, i) => (
                <AnimatedSkillBar key={s.name} {...s} delay={i * 0.06} />
              ))}
            </div>
          </AccordionSection>

          {/* Certificaciones */}
          <AccordionSection title="Certificaciones INACAP" icon={Award}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CERTS_CV.map((c, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-[#151A24] border border-[#262C3A] hover:border-[#E5C158]/30 transition-colors">
                  <p className="text-sm font-medium text-[#F5F6F8] leading-snug mb-2">{c.title}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-[#E5C158]">{c.year}</span>
                    <span className="text-[10px] font-mono text-[#A8AFC0]">N° {c.number}</span>
                  </div>
                </div>
              ))}
            </div>
          </AccordionSection>

          {/* Idiomas */}
          <AccordionSection title="Idiomas" icon={Globe}>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {IDIOMAS_CV.map((l, i) => (
                <div key={i} className="p-3 rounded-xl bg-[#151A24] border border-[#262C3A] text-center">
                  <div className="text-2xl mb-1">{l.flag}</div>
                  <div className="text-sm font-semibold text-[#F5F6F8]">{l.lang}</div>
                  <div className="text-[11px] text-[#A8AFC0] mt-0.5">{l.level}</div>
                </div>
              ))}
            </div>
          </AccordionSection>
        </motion.div>

        {/* Footer del CV */}
        <div className="text-center py-6 border-t border-[#262C3A]">
          <p className="text-xs text-[#A8AFC0]">
            CV Maestro actualizado — Diciembre 2026 ·{' '}
            <a href="/#contact" className="text-[#6B9BFF] hover:underline">Contacto directo</a>
          </p>
        </div>
      </main>
    </div>
  );
}
