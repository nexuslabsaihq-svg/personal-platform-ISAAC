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
    description: 'Control administrativo, procesos y gestión operativa; práctica académica en HCMFRONT (APGP01).',
    url: 'https://drive.google.com/file/d/1TVdZKreRzsx9tVbGS4ieJHIf5ezCMqh_/view?usp=drivesdk',
  },
  {
    id: 'rrhh',
    label: 'Recursos Humanos y Remuneraciones',
    description: 'Remuneraciones, Previred y coordinación de equipos; práctica académica en HCMFRONT (APGP01).',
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

const RESUMEN = `Egresado de Ingeniería en Administración de Empresas en IP INACAP Sede Ñuñoa (2023–2026), con defensa de título aprobada y sin ramos pendientes por cursar. Técnico de Nivel Superior en Administración de Empresas, CFT INACAP Sede Ñuñoa (2023–2024; 1.602 horas, promedio final 5,9/7,0). Experiencia operativa en retail y gastronomía (Dunkin' — Alimentos Arauco, Calama; Restobar Delicias — Cuatro SpA, Mallplaza Egaña) y un resumen de 38 cotizaciones previsionales en 17 razones sociales (oct. 2020–ago. 2025), además de contratos de honorarios de 2024. Perfil híbrido en etapa de inserción: criterio administrativo + operación real + analítica de datos + supervisión humana responsable de IA. 18 credenciales acreditadas, 37 cuadernos de investigación en Gemini Notebook y prototipos funcionales desarrollados con desarrollo asistido por IA.`;

const EXPERIENCIA = [
  {
    role: 'Operador de Barra y Caja POS',
    company: 'Restobar Delicias · Cuatro SpA, Mallplaza Egaña',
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
    role: 'Operario / Subgerente de Turno',
    company: "Dunkin' · Alimentos Arauco Ltda., Calama",
    period: 'Sep. 2022 – Ene. 2023',
    type: 'Experiencia laboral',
    description: 'Operación de sala y barra en un local de alto tráfico, con apertura, cierre, cuadratura de caja POS y control de inventarios y mermas.',
    highlights: [
      'Cuadratura de caja POS y control de efectivo al cierre de turno',
      'Control diario de inventarios, mermas y continuidad del servicio',
      'Atención de clientes y apoyo en la coordinación del turno',
    ],
  },
  {
    role: 'Fundador & Desarrollador',
    company: 'Finance Nexus',
    companyUrl: 'https://github.com/nexuslabsaihq-svg',
    period: '2025 — Presente',
    type: 'Proyecto propio (prototipo funcional)',
    description: 'ERP SaaS financiero para pymes (React 19 / Vite / Firebase / Gemini API), orientado a control de liquidez, remuneraciones y métricas operativas. Prototipo funcional: no es una empresa con clientes pagos ni ingresos comerciales; el aporte humano es conceptualización, lógica de negocio y dirección técnica con desarrollo asistido por IA.',
    highlights: [
      'Automatización de reportes y flujo de caja con Gemini API',
      'Diseño mobile-first para control de gestión de PYME',
      'Estado: prototipo funcional en desarrollo',
    ],
  },
  {
    role: 'Arquitecto de Sistemas Multi-Agente',
    company: 'Dante AI Core / La Casa de Dante',
    companyUrl: 'https://github.com/nexuslabsaihq-svg',
    period: '2025 — Presente',
    type: 'Proyecto propio (arquitectura en desarrollo)',
    description: 'Arquitectura modular de orquestación cognitiva (TypeScript / Next.js / Supabase) y bóveda BYOK con cifrado AES-256-GCM (PKCE). Proyectos en desarrollo, no empresas con clientes pagos; aporte humano en conceptualización, lógica de negocio y dirección técnica con desarrollo asistido por IA.',
    highlights: [
      'Dante AI Core: arquitectura modular de orquestación, 58 commits',
      'La Casa de Dante: interfaz web y bóveda BYOK AES-256-GCM, 85 commits',
      'Integración práctica en flujos administrativos y de productividad',
    ],
  },
  {
    role: 'Desarrollador del Portafolio',
    company: 'Portafolio Personal',
    companyUrl: 'https://github.com/nexuslabsaihq-svg',
    period: '2026 — Presente',
    type: 'Proyecto propio',
    description: 'Sitio personal en React 18 / Vite 5 / Three.js (56 commits), con temas Beige Claro/Oscuro, traductor ES/EN/FR/IT y escena 3D.',
    highlights: [
      'Diseño responsive y accesible en ambos temas',
      'Traductor multilingüe ES/EN/FR/IT',
      'Escena Three.js con carga diferida y fallback',
    ],
  },
];

const EDUCACION = [
  {
    degree: 'Ingeniería en Administración de Empresas',
    institution: 'IP INACAP — Sede Ñuñoa',
    period: '2023 — Dic. 2026 · Egresado (defensa aprobada)',
    nota: '40/46 asignaturas · sin ramos pendientes',
    highlights: [
      'Egresado con defensa de título aprobada (Dic. 2026)',
      'Promedio parcial Primavera 2026: 6,56/7,0; asistencia media 90,3%',
      'Formación en control de gestión, finanzas corporativas y análisis de datos',
    ],
  },
  {
    degree: 'Técnico de Nivel Superior en Administración de Empresas',
    institution: 'CFT INACAP — Sede Ñuñoa',
    period: 'Titulado · 2023–2024 (1.602 horas)',
    nota: '5,9 / 7,0 — promedio final',
    highlights: [
      'Promedio final 5,9/7,0 en 1.602 horas de formación',
      '8 salidas intermedias acreditadas por INACAP',
      'Práctica académica en HCMFRONT (Gestión de Personas, APGP01, nota 6,7)',
    ],
  },
];

const SKILLS_CV = [
  { name: 'Excel / Google Sheets', level: 75, category: 'Herramientas' },
  { name: 'HCMFRONT (práctica académica, APGP01)', level: 65, category: 'Herramientas' },
  { name: 'Power BI (en curso)', level: 45, category: 'Herramientas' },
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
  { lang: 'Inglés', level: 'Intermedio funcional (lectura técnica y estudio autónomo)', flag: '🇬🇧' },
  { lang: 'Francés', level: 'Básico (estudio autónomo continuo en Duolingo)', flag: '🇫🇷' },
];

// ─── Componentes ─────────────────────────────────────────────────────────────

function AccordionSection({ title, icon: Icon, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-[var(--border-color)] rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 bg-[var(--bg-card)] hover:bg-[var(--bg-card)] transition-colors text-left group"
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          <Icon size={18} className="text-[#6B9BFF]" />
          <span className="font-sora font-semibold text-[var(--text-main)] group-hover:text-white transition-colors">
            {title}
          </span>
        </div>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown size={16} className="text-[var(--text-muted)]" />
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
            <div className="px-6 py-5 bg-[var(--bg-dark)] border-t border-[var(--border-color)]">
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
          <span className="text-sm text-[var(--text-main)]">{name}</span>
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-muted)]">
            {category}
          </span>
        </div>
        <span className="text-xs font-mono text-[var(--text-muted)]">{level}%</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-[var(--bg-card)] border border-[var(--border-color)] overflow-hidden">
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
    <div className="min-h-screen bg-[var(--bg-dark)] font-inter">
      {/* Header del CV */}
      <div className="border-b border-[var(--border-color)] bg-[var(--bg-card)]/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors"
          >
            <ArrowLeft size={14} />
            Volver al portafolio
          </a>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-[var(--text-muted)]">CV Maestro Dic 2026 — Actualizado</span>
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
          className="p-8 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#6B9BFF]/5 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-start gap-6">
            <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-[#6B9BFF]/40 shrink-0">
              <img src="/images/profile.jpg" alt="Isaac Pastén" className="w-full h-full object-cover" />
            </div>

            <div className="flex-1">
              <h1 className="font-sora font-bold text-2xl sm:text-3xl text-[var(--text-main)] mb-1">
                {CV_META.name}
              </h1>
              <p className="text-[var(--text-muted)] mb-4">{CV_META.title}</p>

              <div className="flex flex-wrap gap-3">
                <div className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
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
              <div className="text-xs text-[var(--text-muted)] mt-0.5">Nota TNS</div>
              <div className="text-[10px] font-mono text-[#E5C158] mt-0.5">Promedio final · Defensa aprobada</div>
            </div>
          </div>

          {/* Descarga CV Maestro + Selector por Área */}
          <div className="relative z-10 mt-6 pt-6 border-t border-[var(--border-color)] space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CV_MAESTROS.map((cv) => (
                <a
                  key={cv.url}
                  href={cv.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`flex items-center justify-between gap-3 p-4 rounded-2xl border transition-all ${
                    cv.primary
                      ? 'bg-[#6B9BFF]/15 border-[#6B9BFF]/40 hover:border-[#6B9BFF] text-[var(--text-main)]'
                      : 'bg-[var(--bg-dark)] border-[var(--border-color)] hover:border-emerald-400/50 text-[var(--text-main)]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <Download size={15} className={cv.primary ? 'text-[#6B9BFF] shrink-0' : 'text-emerald-400 shrink-0'} />
                      <span className="truncate">{cv.label}</span>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] mt-1">{cv.subtitle}</p>
                  </div>
                  <ExternalLink size={14} className="text-[var(--text-muted)] shrink-0" />
                </a>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-[var(--bg-dark)] border border-[var(--border-color)] space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <FileText size={15} className="text-[#E5C158]" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-main)]">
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
                          ? 'bg-[var(--bg-card)] border-[#6B9BFF] text-[var(--text-main)] font-semibold'
                          : 'bg-[var(--bg-card)]/50 border-[var(--border-color)] text-[var(--text-muted)] hover:border-[#6B9BFF]/40 hover:text-[var(--text-main)]'
                      }`}
                    >
                      {area.label}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-[var(--text-muted)]">{selectedArea.description}</p>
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
            <p className="text-[var(--text-muted)] leading-relaxed">{RESUMEN}</p>
          </AccordionSection>

          {/* Experiencia */}
          <AccordionSection title="Experiencia y Proyectos Aplicados" icon={Briefcase} defaultOpen>
            <div className="space-y-8">
              {EXPERIENCIA.map((exp, i) => (
                <div key={i} className="relative pl-6 border-l-2 border-[var(--border-color)]">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-[#6B9BFF]/30 border-2 border-[#6B9BFF]" />
                  <div className="mb-1">
                    <h3 className="font-sora font-semibold text-[var(--text-main)]">{exp.role}</h3>
                    <div className="flex flex-wrap items-center gap-3 mt-1">
                      {exp.companyUrl ? (
                        <a href={exp.companyUrl} target="_blank" rel="noreferrer"
                          className="text-sm text-[#6B9BFF] hover:underline">{exp.company}</a>
                      ) : (
                        <span className="text-sm text-[var(--text-muted)]">{exp.company}</span>
                      )}
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-muted)]">
                        {exp.type}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] mt-1">
                      <Calendar size={11} />
                      {exp.period}
                    </div>
                  </div>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed mt-3 mb-3">{exp.description}</p>
                  <ul className="space-y-1">
                    {exp.highlights.map((h, j) => (
                      <li key={j} className="flex items-start gap-2 text-xs text-[var(--text-muted)]">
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
                <div key={i} className="relative pl-6 border-l-2 border-[var(--border-color)]">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-[#E5C158]/30 border-2 border-[#E5C158]" />
                  <h3 className="font-sora font-semibold text-[var(--text-main)]">{edu.degree}</h3>
                  <p className="text-sm text-[var(--text-muted)] mt-0.5">{edu.institution}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-1">
                    <span className="text-xs text-[var(--text-muted)] flex items-center gap-1">
                      <Calendar size={11} /> {edu.period}
                    </span>
                    <span className="text-xs font-mono text-[#E5C158]">{edu.nota}</span>
                  </div>
                  <ul className="mt-3 space-y-1">
                    {edu.highlights.map((h, j) => (
                      <li key={j} className="flex items-start gap-2 text-xs text-[var(--text-muted)]">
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
                <div key={i} className="p-3.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-[#E5C158]/30 transition-colors">
                  <p className="text-sm font-medium text-[var(--text-main)] leading-snug mb-2">{c.title}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-[#E5C158]">{c.year}</span>
                    <span className="text-[10px] font-mono text-[var(--text-muted)]">N° {c.number}</span>
                  </div>
                </div>
              ))}
            </div>
          </AccordionSection>

          {/* Idiomas */}
          <AccordionSection title="Idiomas" icon={Globe}>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {IDIOMAS_CV.map((l, i) => (
                <div key={i} className="p-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-center">
                  <div className="text-2xl mb-1">{l.flag}</div>
                  <div className="text-sm font-semibold text-[var(--text-main)]">{l.lang}</div>
                  <div className="text-[11px] text-[var(--text-muted)] mt-0.5">{l.level}</div>
                </div>
              ))}
            </div>
          </AccordionSection>
        </motion.div>

        {/* Footer del CV */}
        <div className="text-center py-6 border-t border-[var(--border-color)]">
          <p className="text-xs text-[var(--text-muted)]">
            CV Maestro actualizado — Diciembre 2026 ·{' '}
            <a href="/#contact" className="text-[#6B9BFF] hover:underline">Contacto directo</a>
          </p>
        </div>
      </main>
    </div>
  );
}
