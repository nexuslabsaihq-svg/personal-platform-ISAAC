import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { FolderGit2, Award, Cpu, ExternalLink, Github, CheckCircle2, Star, Sparkles, ArrowRight, Lock } from 'lucide-react';
import RevealOnScroll from './ui/RevealOnScroll';
import { usePointerDevice } from '../hooks/usePointerDevice';
import { useReducedMotion } from '../hooks/useReducedMotion';

const TABS = [
  { id: 'projects', label: 'Proyectos', icon: FolderGit2 },
  { id: 'certificates', label: 'Certificaciones', icon: Award },
  { id: 'tech-stack', label: 'Stack Técnico', icon: Cpu },
];

const PROJECTS = [
  {
    category: 'inacap',
    title: 'Barrio Brasil Vivo (FGIE03) — Innovación & Prototipos',
    badge: 'INACAP · Innovación',
    badgeColor: 'bg-green-custom/15 text-green-custom border-green-custom/30',
    description: 'Diseño de solución territorial y prototipado orientado a revitalizar la experiencia comunitaria y comercial del sector.',
    problem: 'Aborda la desconexión entre actores locales y la necesidad de soluciones territoriales centradas en las personas.',
    profileProof: 'Demuestra pensamiento de diseño (Design Thinking), prototipado rápido e innovación aplicada al entorno real.',
    tags: ['Innovación Territorial', 'Prototipado', 'Design Thinking'],
    accentColor: '#3DDC97',
    links: [
      { label: 'Presentación Prototipos', url: 'https://docs.google.com/presentation/d/1cCZOa9aznovr4GzG_bwMna4WM-BXF0GA6sRM8glC9ms/view' },
      { label: 'Informe Interactivo', url: 'https://drive.google.com/file/d/1JGkbAXYQ7HHKqei0KPdsonJaXuU2_Gzg/view' },
    ],
  },
  {
    category: 'inacap',
    title: 'WOM Chile — Experiencia del Usuario (UX)',
    badge: 'INACAP · UX & Cultura',
    badgeColor: 'bg-green-custom/15 text-green-custom border-green-custom/30',
    description: 'Evaluación integral de cultura digital, puntos de contacto omnicanal y experiencia cliente en telecomunicaciones.',
    problem: 'Identifica fricciones en el viaje del usuario y oportunidades de mejora en la adopción digital y atención al cliente.',
    profileProof: 'Demuestra dominio de metodologías UX, análisis de experiencia cliente y comunicación ejecutiva de hallazgos.',
    tags: ['UX Research', 'Cultura Digital', 'Experiencia Cliente'],
    accentColor: '#3DDC97',
    links: [
      { label: 'Presentación Oral Élite', url: 'https://docs.google.com/presentation/d/1Ars05aDl5-wwUlO8DBWeJkaMwydnZPRF_LI9h3oWHGM/view' },
      { label: 'Informe Escrito', url: 'https://docs.google.com/document/d/12NJDD5XxNvU7mrizAKgfIKESAtxUbta7aMTxbbYcbZA/view' },
    ],
  },
  {
    category: 'inacap',
    title: 'Renacimiento Minimarket — Estrategia y Control de Gestión',
    badge: 'INACAP · Control PYME',
    badgeColor: 'bg-green-custom/15 text-green-custom border-green-custom/30',
    description: 'Ordenamiento operativo, control de inventarios y estructuración financiera para negocio minorista PYME.',
    problem: 'Soluciona el desorden en flujo de caja, control de mermas, reposición de stock y falta de indicadores de rentabilidad.',
    profileProof: 'Demuestra aplicación práctica de control de gestión, finanzas PYME y estandarización de procesos comerciales.',
    tags: ['Control de Gestión', 'Ordenamiento PYME', 'Flujo de Caja'],
    accentColor: '#3DDC97',
    links: [],
  },
  // BLOQUE 2: Tecnología, IA & Sistemas
  {
    category: 'tech',
    title: 'Finance Nexus',
    badge: 'ERP SaaS · SII / Previred',
    badgeColor: 'bg-accent/15 text-accent border-accent/40',
    description: 'ERP SaaS adaptado a la normativa chilena (SII / Previred) para gestión financiera, remuneraciones y control de liquidez PYME.',
    problem: 'Resuelve la fragmentación contable, el cálculo manual de obligaciones tributarias/previsionales y la falta de KPIs en tiempo real.',
    profileProof: 'Demuestra capacidad de traducir normativa chilena y gestión administrativa en arquitectura de software productiva.',
    tags: ['React', 'Firebase', 'Normativa SII/Previred', 'Gemini API'],
    deepLink: '/finance-nexus',
    featured: true,
    accentColor: '#6B9BFF',
    links: [
      { label: 'Ver Plataforma', url: 'https://finance-nexus.vercel.app' },
    ],
  },
  {
    category: 'tech',
    title: 'Dante AI Core / La Casa de Dante',
    badge: 'Sistema Multi-Agente',
    badgeColor: 'bg-violet-custom/15 text-violet-custom border-violet-custom/30',
    description: 'Arquitectura multi-agente orientada a automatización inteligente de flujos operativos, análisis y orquestación de tareas.',
    problem: 'Elimina tareas repetitivas de coordinación, procesamiento de información y seguimiento operativo mediante agentes especializados.',
    profileProof: 'Demuestra visión tecnológica avanzada, diseño de sistemas con IA aplicada y ejecución técnica en entornos reales.',
    tags: ['Multi-Agente', 'IA Aplicada', 'Automatización', 'GitHub'],
    deepLink: '/dante',
    accentColor: '#A78BFA',
    links: [
      { label: 'Dante AI Core', url: 'https://github.com/isaacipp1709-cloud/Dante-AI-Core', icon: 'github' },
      { label: 'La Casa de Dante', url: 'https://github.com/isaacipp1709-cloud/la-casa-de-dante', icon: 'github' },
    ],
  },
];

const CERTIFICATES = [
  { title: 'Business Analytics', issuer: 'INACAP', year: 'Nov. 2024' },
  { title: 'Analista de Gestión Administrativo', issuer: 'INACAP', year: 'Nov. 2024' },
  { title: 'Asistente Administrativo', issuer: 'INACAP', year: 'Nov. 2024' },
  { title: 'Asistente Tributario', issuer: 'INACAP', year: 'Nov. 2024' },
  { title: 'Asistente en Marketing', issuer: 'INACAP', year: 'Nov. 2024' },
  { title: 'Compras Públicas', issuer: 'INACAP', year: 'Nov. 2024' },
  { title: 'Administración de la Emergencia', issuer: 'INACAP', year: 'Nov. 2024' },
  { title: 'Asistente en Remuneraciones', issuer: 'INACAP', year: 'Dic. 2023' },
];

const TECH_STACK = {
  'Gestión & Negocios': [
    { name: 'Excel / Google Sheets', level: 'Intermedio' },
    { name: 'Power BI', level: 'Básico' },
    { name: 'HCMFRONT ERP', level: 'Intermedio (70%)' },
    { name: 'BPMN 2.0', level: 'Intermedio' },
    { name: 'Gestión de Proyectos Scrum', level: 'Intermedio' },
  ],
  'Herramientas Digitales & IA': [
    { name: 'React / Vite', level: 'Intermedio' },
    { name: 'Firebase', level: 'Básico-Intermedio' },
    { name: 'Gemini API', level: 'Intermedio' },
    { name: 'Claude (Anthropic)', level: 'Intermedio' },
    { name: 'Prompt Engineering', level: 'Avanzado' },
    { name: 'Tailwind CSS', level: 'Intermedio' },
  ],
};

// 3D Tilt Card mejorado
function TiltCard({ children, className = '' }) {
  const isFine = usePointerDevice();
  const reducedMotion = useReducedMotion();
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!isFine || reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX: tilt.x, rotateY: tilt.y }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      style={{ transformStyle: 'preserve-3d', perspective: 800 }}
      className={className}
      data-cursor="project"
    >
      {children}
    </motion.div>
  );
}

// Project card component
function ProjectCard({ project, index, total }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <RevealOnScroll key={project.title} delay={index * 0.1}>
      <TiltCard className="h-full">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: index * 0.08 }}
          className="group relative h-full flex flex-col p-6 rounded-2xl bg-surface/80 border border-border-dark hover:border-accent/40 transition-all duration-300 hover:shadow-card backdrop-blur-sm overflow-hidden"
          whileHover={{ y: -4 }}
        >
          {/* Glow effect on hover */}
          <motion.div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
            style={{
              background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${project.accentColor}08, transparent 60%)`,
            }}
          />

          {/* Badge */}
          <div className="flex items-center justify-between mb-4 relative z-10">
            <motion.span
              className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold border ${project.badgeColor}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.08 + 0.2 }}
            >
              {project.badge}
            </motion.span>
            {project.featured && (
              <motion.div
                animate={{ rotate: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Star size={14} className="text-gold fill-gold" />
              </motion.div>
            )}
          </div>

          {/* Title */}
          <h3 className="font-sora font-bold text-lg text-text-main mb-2 group-hover:text-accent transition-colors relative z-10">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-text-muted leading-relaxed flex-1 mb-4 relative z-10">
            {project.description}
          </p>
            {(project.problem || project.profileProof) && (
              <div className="bg-app/60 border border-border-dark/60 rounded-lg p-3 space-y-1.5 mb-4 text-xs relative z-10">
                {project.problem && (
                  <p className="text-text-muted leading-relaxed">
                    <span className="text-text-main font-semibold">Problema que resuelve:</span> {project.problem}
                  </p>
                )}
                {project.profileProof && (
                  <p className="text-text-muted leading-relaxed">
                    <span className="text-accent font-semibold">Qué demuestra:</span> {project.profileProof}
                  </p>
                )}
              </div>
            )}
          {/* Tags — reveal on hover */}
          <motion.div className="flex flex-wrap gap-1.5 mb-4 relative z-10">
            {project.tags.map((tag) => (
              <motion.span
                key={tag}
                className="px-2.5 py-1 rounded-md bg-app border border-border-dark text-[11px] font-mono text-text-muted group-hover:border-accent/40 transition-all duration-200"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: index * 0.08 + 0.3 }}
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>

                  {/* Links */}
            {(project.deepLink || (project.links && project.links.length > 0)) && (
              <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-border-dark/60 relative z-10">
                {project.deepLink && (
                  <a
                    href={project.deepLink}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:text-accent/80 bg-accent/10 border border-accent/30 px-2.5 py-1.5 rounded-lg transition-colors"
                  >
                    <ExternalLink size={13} />
                    Ver Módulo
                  </a>
                )}
                {project.links?.map((item) => (
                  <a
                    key={item.url}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-text-main hover:text-accent bg-app/70 hover:bg-accent/10 border border-border-dark hover:border-accent/40 px-2.5 py-1.5 rounded-lg transition-colors"
                  >
                    {item.icon === 'github' ? <Github size={13} /> : <ExternalLink size={13} />}
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </motion.div>
      </TiltCard>
    </RevealOnScroll>
  );
}

// Certificate item component
function CertificateItem({ cert, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <RevealOnScroll key={cert.title} delay={index * 0.07}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, x: -12 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
        transition={{ duration: 0.4, delay: index * 0.07 }}
        className="flex items-start gap-4 p-4 rounded-xl bg-surface/80 border border-border-dark hover:border-gold/30 transition-all duration-200 group backdrop-blur-sm"
        whileHover={{ scale: 1.02, y: -2 }}
      >
        <motion.div
          className="w-9 h-9 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center text-gold shrink-0 group-hover:bg-gold/20 transition-colors"
          whileHover={{ scale: 1.12, rotate: 8 }}
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
        >
          <CheckCircle2 size={16} />
        </motion.div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-text-main leading-tight group-hover:text-accent transition-colors">
            {cert.title}
          </p>
          <div className="flex items-center gap-2 mt-1.5">
            <span className="text-[11px] font-mono text-text-muted">{cert.issuer}</span>
            <span className="w-1 h-1 rounded-full bg-border-dark" />
            <span className="text-[11px] font-mono text-gold">{cert.year}</span>
          </div>
        </div>
      </motion.div>
    </RevealOnScroll>
  );
}

// Tech stack category component
function TechCategory({ category, items, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <RevealOnScroll key={category} delay={index * 0.1}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 16 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.4, delay: index * 0.1 }}
        className="p-5 rounded-2xl bg-surface/80 border border-border-dark backdrop-blur-sm space-y-4 hover:border-accent/30 transition-all duration-200"
        whileHover={{ y: -4 }}
      >
        <h3 className="text-sm font-sora font-semibold text-text-main flex items-center gap-2">
          <motion.div
            whileHover={{ rotate: 12, scale: 1.2 }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          >
            <Sparkles size={14} className="text-accent" />
          </motion.div>
          {category}
        </h3>
        <div className="space-y-3">
          {items.map((item, idx) => (
            <motion.div
              key={item.name}
              className="flex items-center justify-between py-2 border-b border-border-dark/50 last:border-0 group"
              initial={{ opacity: 0, x: -8 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
              transition={{ delay: index * 0.1 + idx * 0.05 }}
              whileHover={{ x: 4 }}
            >
              <span className="text-sm text-text-muted group-hover:text-text-main transition-colors">
                {item.name}
              </span>
              <motion.span
                className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-app border border-border-dark text-text-muted"
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(107, 155, 255, 0.1)' }}
              >
                {item.level}
              </motion.span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </RevealOnScroll>
  );
}

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState('projects');
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="py-24 max-w-6xl mx-auto px-4 sm:px-6 border-t border-border-dark/40 relative overflow-hidden"
    >
      {/* Fondo decorativo */}
      {!reducedMotion && (
        <motion.div
          className="absolute inset-0 pointer-events-none -z-10"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-accent/5 blur-3xl"
            animate={!reducedMotion ? { scale: [1, 1.15, 1] } : {}}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      )}

      <div className="space-y-10 relative z-10">
        {/* Header */}
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <motion.div className="space-y-3">
              <p className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
                // 03. Selected Work
              </p>
              <h2 className="text-3xl sm:text-4xl font-sora font-bold tracking-tight text-text-main">
                Portafolio & Evidencias
              </h2>
            </motion.div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              {/* Tab Switcher */}
              <motion.div
                className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-surface border border-border-dark w-full sm:w-fit backdrop-blur-sm"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                {TABS.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <motion.button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors duration-200 flex-1 sm:flex-initial justify-center ${
                        isActive ? 'text-text-main' : 'text-text-muted hover:text-text-main'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="portfolio-tab"
                          className="absolute inset-0 rounded-xl bg-app border border-border-dark shadow-sm"
                          transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                        />
                      )}
                      <Icon size={14} className="relative z-10" />
                      <span className="relative z-10 hidden sm:inline">{tab.label}</span>
                    </motion.button>
                  );
                })}
              </motion.div>

              <a
                href="/centro-estrategia"
                className="btn-3d inline-flex items-center justify-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-2.5 text-sm font-semibold text-accent hover:bg-accent/20 whitespace-nowrap"
                title="Acceso protegido al Centro de Estrategia"
              >
                <Lock size={14} aria-hidden="true" />
                Centro de Estrategia
              </a>
            </div>
          </div>
        </RevealOnScroll>

        {/* Centro de Estrategia — vista invitado */}
        <section id="centro" className="mb-6 scroll-mt-28">
          <RevealOnScroll>
            <div className="relative overflow-hidden rounded-3xl border border-violet-custom/25 bg-gradient-to-br from-violet-custom/10 via-surface to-accent/10 p-5 sm:p-6">
              <div className="flex flex-col lg:flex-row lg:items-center gap-5">
                <div className="flex-1 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-custom/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-violet-custom">
                      <Sparkles size={12} /> Modo invitado
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">
                      Centro de Estrategia
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-sora font-bold text-text-main">
                    Centro de Estrategia
                  </h3>
                  <p className="text-xs leading-relaxed text-text-muted">
                    Seguimiento de mi CV, trazabilidad laboral y cuadernos de trabajo. Aquí ves solo el resumen para visitantes; el detalle completo requiere credenciales.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <a href="/centro-estrategia" className="btn-3d inline-flex items-center gap-1.5 rounded-full bg-violet-custom px-4 py-2 text-xs font-semibold text-white">
                      <Lock size={14} aria-hidden="true" /> Acceso completo
                    </a>
                    <a href="/" className="btn-3d inline-flex items-center gap-1.5 rounded-full border border-border-dark bg-surface px-4 py-2 text-xs font-semibold text-text-main">
                      Volver al portafolio <ArrowRight size={14} />
                    </a>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 lg:w-[24rem] gap-2">
                  {[
                    { value: '7', label: 'Módulos' },
                    { value: '42', label: 'Registros' },
                    { value: '5', label: 'Estados' },
                    { value: '4', label: 'Categorías' },
                  ].map((s) => (
                    <div key={s.label} className="rounded-2xl border border-border-dark bg-surface/70 p-3">
                      <p className="text-xl font-sora font-bold text-text-main">{s.value}</p>
                      <p className="text-[10px] uppercase tracking-[0.12em] text-text-muted">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: 'Laboral', value: '20' },
                  { label: 'Honorarios', value: '6' },
                  { label: 'Académico', value: '11' },
                  { label: 'Proyectos', value: '5' },
                ].map((c) => (
                  <div key={c.label} className="flex items-center justify-between rounded-xl bg-surface/60 px-3 py-2 text-xs">
                    <span className="font-medium text-text-main">{c.label}</span>
                    <span className="font-mono text-text-muted">{c.value}</span>
                  </div>
                ))}
              </div>

              <p className="mt-3 text-[10px] leading-relaxed text-text-muted">
                Vista invitado: 42 registros, 5 estados y 4 categorías. Sin datos personales, montos ni verificaciones.
              </p>
            </div>
          </RevealOnScroll>
        </section>

        {/* Dante highlight */}
        <RevealOnScroll>
          <a
            href="/dante"
            className="group mb-6 flex flex-col sm:flex-row items-center gap-3 rounded-2xl border border-violet-custom/25 bg-violet-custom/5 p-3 transition-all hover:border-violet-custom/50 hover:bg-violet-custom/10"
          >
            <img
              src="/images/dante-casa-dante-01.jpg"
              alt="La Casa de Dante"
              className="h-20 w-28 shrink-0 rounded-xl object-cover"
              loading="lazy"
            />
            <img
              src="/images/dante-ai-core-01.jpg"
              alt="Dante AI Core"
              className="h-20 w-28 shrink-0 rounded-xl object-cover"
              loading="lazy"
            />
            <div className="flex-1 text-center sm:text-left space-y-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-custom">
                // Proyecto insignia
              </p>
              <p className="text-sm font-semibold text-text-main">
                La Casa de Dante y Dante AI Core
              </p>
              <p className="text-xs leading-relaxed text-text-muted">
                Una tradición clásica revuelta por inteligencia artificial multi-agente: arquitectura, poesía y auditoría previa en un solo sistema.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-custom px-4 py-2 text-xs font-semibold text-white btn-3d">
              Ver apartado Dante <ArrowRight size={14} />
            </span>
          </a>
        </RevealOnScroll>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {/* PROJECTS */}
                 {activeTab === 'projects' && (
            <div className="space-y-12">
              <div>
                <h3 className="text-lg font-display font-bold text-text-main mb-6 flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-green-custom" />
                  Proyectos Académicos INACAP
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {PROJECTS.filter((p) => p.category === 'inacap').map((project, i, arr) => (
                    <ProjectCard key={project.title} project={project} index={i} total={arr.length} />
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-display font-bold text-text-main mb-6 flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-accent" />
                  Tecnología, IA & Sistemas
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {PROJECTS.filter((p) => p.category === 'tech').map((project, i, arr) => (
                    <ProjectCard key={project.title} project={project} index={i} total={arr.length} />
                  ))}
                </div>
              </div>
            </div>
          )}

            {/* CERTIFICATES */}
            {activeTab === 'certificates' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CERTIFICATES.map((cert, i) => (
                  <CertificateItem key={cert.title} cert={cert} index={i} />
                ))}

                <RevealOnScroll delay={0.6} className="sm:col-span-2">
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="mt-2 p-4 rounded-xl bg-gold/5 border border-gold/20 flex items-center justify-between hover:bg-gold/10 transition-all duration-200"
                  >
                    <span className="text-sm text-text-muted">
                      Ver todos los certificados con fechas y números de registro
                    </span>
                    <motion.a
                      href="#certifications"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:text-accent transition-colors group"
                      whileHover={{ x: 4 }}
                    >
                      Ver certificaciones{' '}
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </motion.a>
                  </motion.div>
                </RevealOnScroll>
              </div>
            )}

            {/* TECH STACK */}
            {activeTab === 'tech-stack' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {Object.entries(TECH_STACK).map(([category, items], ci) => (
                  <TechCategory key={category} category={category} items={items} index={ci} />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
