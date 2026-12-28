import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Calendar, Hash, ExternalLink, CheckCircle2, Filter, ChevronLeft, ChevronRight, Disc, Layers } from 'lucide-react';
import RevealOnScroll from './ui/RevealOnScroll';

const CERTIFICATES = [
  {
    id: 1,
    title: 'Business Analytics',
    number: '11462629',
    date: '14-11-2024',
    year: 2024,
    issuer: 'INACAP',
    issuerUrl: 'https://www.inacap.cl',
    description: 'Planificación estratégica empresarial, análisis de datos para toma de decisiones, tableros de mando (dashboards), KPIs y herramientas de inteligencia de negocios aplicadas a organizaciones.',
  },
  {
    id: 2,
    title: 'Analista de Gestión Administrativo',
    number: '11462618',
    date: '14-11-2024',
    year: 2024,
    issuer: 'INACAP',
    issuerUrl: 'https://www.inacap.cl',
    description: 'Gestión y análisis de procesos administrativos, control de documentación, coordinación de unidades de negocio y manejo de sistemas de información empresarial.',
  },
  {
    id: 3,
    title: 'Asistente Administrativo',
    number: '10263610',
    date: '27-07-2024',
    year: 2024,
    issuer: 'INACAP',
    issuerUrl: 'https://www.inacap.cl',
    description: 'Apoyo a la gestión de oficinas, manejo de correspondencia, archivo físico y digital, atención a clientes internos y externos, y manejo de herramientas de productividad.',
  },
  {
    id: 4,
    title: 'Asistente Tributario',
    number: '11462626',
    date: '14-11-2024',
    year: 2024,
    issuer: 'INACAP',
    issuerUrl: 'https://www.inacap.cl',
    description: 'Fundamentos del sistema tributario chileno, declaración de impuestos (F22, F29), IVA, retenciones y obligaciones tributarias de personas y empresas ante el SII.',
  },
  {
    id: 5,
    title: 'Asistente en Marketing',
    number: '11462623',
    date: '14-11-2024',
    year: 2024,
    issuer: 'INACAP',
    issuerUrl: 'https://www.inacap.cl',
    description: 'Fundamentos de marketing digital y tradicional, segmentación de mercado, posicionamiento de marca, análisis de competencia y estrategias de comunicación comercial.',
  },
  {
    id: 6,
    title: 'Compras Públicas',
    number: '11462632',
    date: '14-11-2024',
    year: 2024,
    issuer: 'INACAP',
    issuerUrl: 'https://www.inacap.cl',
    description: 'Sistema de compras y contrataciones del Estado chileno (Mercado Público / ChileCompra), licitaciones, convenios marco, órdenes de compra y normativa vigente.',
  },
  {
    id: 7,
    title: 'Administración de la Emergencia',
    number: '11462608',
    date: '14-11-2024',
    year: 2024,
    issuer: 'INACAP',
    issuerUrl: 'https://www.inacap.cl',
    description: 'Gestión de crisis y continuidad operacional, planificación de respuesta ante emergencias, coordinación de recursos humanos en contextos de contingencia y protocolos de seguridad organizacional.',
  },
  {
    id: 8,
    title: 'Asistente en Remuneraciones',
    number:'9772292',
    date: '23-12-2023',
    year: 2023,
    issuer: 'INACAP',
    issuerUrl: 'https://www.inacap.cl',
    description: 'Liquidación de sueldos y haberes, cotizaciones previsionales y de salud, leyes laborales aplicadas a remuneraciones, finiquitos y manejo de sistemas de RRHH.',
  }, { id: 9, title: 'Excel (8h · Serie OA-2025-0312000887399)', number: 'OA-2025-0312000887399', date: '12-03-2025', year: 2025, issuer: 'Santander Open Academy', issuerUrl: 'https://www.santanderopenacademy.com', description: 'Manejo de hojas de cálculo, fórmulas y análisis de datos en Excel.' }, { id: 10, title: 'Prompt Engineering: How to talk to the AIs', number: null, date: '07-06-2025', year: 2025, issuer: 'LinkedIn Learning', issuerUrl: 'https://www.linkedin.com/learning/', description: 'Diseño de prompts efectivos y comunicación estratégica con modelos de inteligencia artificial.' }, { id: 11, title: 'Liderazgo con Inteligencia Emocional', number: null, date: '06-06-2025', year: 2025, issuer: 'LinkedIn Learning', issuerUrl: 'https://www.linkedin.com/learning/', description: 'Gestión emocional, empatía, comunicación asertiva y liderazgo efectivo de equipos.' }, { id: 12, title: 'AI Fluency for students', number: null, date: '11-12-2026', year: 2026, issuer: 'Anthropic Claude Academy', issuerUrl: 'https://anthropic.skilljar.com', description: 'Fundamentos de fluidez en IA aplicada al aprendizaje, investigación y productividad académica.' },
    { id: 13, title: 'AI Fluency: Framework and foundations', number: null, date: '23-11-2026', year: 2026, issuer: 'Anthropic Claude Academy', issuerUrl: 'https://anthropic.skilljar.com', description: 'Marco conceptual 4D y bases prácticas para la colaboración responsable y efectiva con IA.' }, { id: 14, title: 'AI Fluency for builders', number: null, date: '16-11-2026', year: 2026, issuer: 'Anthropic Claude Academy', issuerUrl: 'https://anthropic.skilljar.com', description: 'Construcción de soluciones, flujos de trabajo y aplicaciones prácticas con modelos de IA.' }, { id: 15, title: 'Claude 101 & Claude Code 101', number: null, date: '14-04-2026', year: 2026, issuer: 'Anthropic Claude Academy', issuerUrl: 'https://anthropic.skilljar.com', description: 'Uso esencial de Claude y Claude Code para desarrollo, automatización y asistencia técnica.' },
];

const getCertArea = (cert) => {
  const text = `${cert.title} ${cert.issuer} ${cert.description || ''}`.toLowerCase();
  if (/anthropic|claude|\bai\b|\bia\b|inteligencia artificial|prompt|llm|fluency/.test(text)) {
    return 'IA & Tecnología';
  }
  if (/excel|datos|data|power bi|sql|python|analytics|ofimática/.test(text)) {
    return 'Datos & Excel';
  }
  if (/remuneraciones|administrativo|compras|emergencia|marketing|gestión|rrhh|negocio|santander/.test(text)) {
    return 'Gestión & Negocios';
  }
  return 'Desarrollo Profesional';
};

const CATEGORIES = ['Todas', ...Array.from(new Set(CERTIFICATES.map(getCertArea)))];

export default function Certifications() {
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [activeIndex, setActiveIndex] = useState(0);

  const filtered =
    selectedCategory === 'Todas'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => getCertArea(c) === selectedCategory);

  const total = filtered.length;
  const safeIndex = total > 0 ? Math.min(activeIndex, total - 1) : 0;

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setActiveIndex(0);
  };

  const handlePrev = () => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const stackIndices = Array.from({ length: Math.min(3, total) }, (_, offset) => (safeIndex + offset) % total);

  return (
    <section id="certifications" className="py-14 md:py-16 px-4 sm:px-6 max-w-5xl mx-auto">
      <RevealOnScroll>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-mono mb-2">
              <Layers size={13} />
              <span>CREDENCIALES VERIFICADAS · {CERTIFICATES.length}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-sora text-text-main">
              Certificaciones &amp; Formación
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <Filter size={13} className="text-text-muted mr-1" />
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium transition-all cursor-pointer border ${
                    active
                      ? 'bg-gold/20 border-gold text-gold shadow-sm'
                      : 'bg-surface/60 border-border-dark/60 text-text-muted hover:text-text-main hover:border-border-dark'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </RevealOnScroll>

      <div className="relative mt-8 pt-6">
        <div className="relative h-[300px] sm:h-[265px] w-full">
          <AnimatePresence mode="popLayout">
            {stackIndices
              .slice()
              .reverse()
              .map((certIdx) => {
                const depth = (certIdx - safeIndex + total) % total;
                const cert = filtered[certIdx];
                const isFront = depth === 0;
                const area = getCertArea(cert);

                return (
                  <motion.div
                    key={`${selectedCategory}-${cert.id}`}
                    layout
                    initial={{ opacity: 0, y: 24, scale: 0.96 }}
                    animate={{
                      opacity: isFront ? 1 : Math.max(0.55, 1 - depth * 0.2),
                      y: -depth * 14,
                      scale: 1 - depth * 0.035,
                      zIndex: 30 - depth,
                    }}
                    exit={{ opacity: 0, y: 28, scale: 0.94 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    onClick={() => !isFront && setActiveIndex(certIdx)}
                    className={`absolute inset-x-0 top-0 rounded-2xl border p-5 sm:p-6 backdrop-blur-md transition-colors ${
                      isFront
                        ? 'bg-surface border-gold/40 shadow-2xl shadow-black/40'
                        : 'bg-surface/90 border-border-dark/70 cursor-pointer hover:border-gold/30'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-gold/15 border border-gold/30 flex items-center justify-center shrink-0">
                          <Award size={18} className="text-gold" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[11px] font-mono uppercase tracking-wider text-gold">
                              {cert.issuer}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-border-dark text-text-muted">
                              {area}
                            </span>
                          </div>
                          <h3 className="text-base sm:text-lg font-semibold font-sora text-text-main truncate">
                            {cert.title}
                          </h3>
                        </div>
                      </div>

                      <span className="px-2.5 py-1 rounded-lg bg-gold/10 border border-gold/25 text-gold text-xs font-mono shrink-0">
                        {cert.year}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-text-muted leading-relaxed line-clamp-3 mb-4">
                      {cert.description}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border-dark/60 text-xs text-text-muted">
                      <div className="flex flex-wrap items-center gap-4">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar size={12} className="text-gold" />
                          {cert.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Hash size={12} className="text-gold" />
                          N° {cert.number ?? 'Verificable'}
                        </span>
                      </div>

                      {cert.issuerUrl && (
                        <a
                          href={cert.issuerUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 text-gold hover:underline font-medium"
                        >
                          <CheckCircle2 size={13} />
                          <span>Verificar</span>
                          <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                  </motion.div>
                );
              })}
          </AnimatePresence>
        </div>

        <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 bg-surface/70 border border-border-dark/70 rounded-xl px-4 py-2.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Certificación anterior"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-gold/15 border border-border-dark hover:border-gold/40 text-xs font-medium text-text-main transition-colors cursor-pointer"
            >
              <ChevronLeft size={14} />
              <span>Anterior</span>
            </button>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/20 border border-border-dark/60 text-xs font-mono text-gold">
              <Disc size={14} className="animate-spin" style={{ animationDuration: '6s' }} />
              <span>
                {safeIndex + 1} / {total}
              </span>
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Siguiente certificación"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-gold/15 border border-border-dark hover:border-gold/40 text-xs font-medium text-text-main transition-colors cursor-pointer"
            >
              <span>Siguiente</span>
              <ChevronRight size={14} />
            </button>
          </div>

          <div className="flex items-center gap-1 overflow-x-auto max-w-full py-0.5">
            {filtered.map((c, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={c.id}
                  type="button"
                  title={c.title}
                  onClick={() => setActiveIndex(idx)}
                  className={`min-w-[44px] min-h-[44px] px-2 rounded-lg text-xs font-mono transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-accent text-white font-bold border-accent'
                      : 'bg-surface/70 text-text-main border-border-dark hover:border-accent/60'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-text-muted">
          <div className="rounded-xl border border-border-dark bg-surface/60 p-3">
            <p className="font-semibold text-text-main mb-1">18 credenciales acreditadas</p>
            <p>8 salidas intermedias de INACAP (con folio), 7 Anthropic Claude Academy (2026), 2 LinkedIn Learning (2025) y 1 Excel de Santander Open Academy (2025).</p>
          </div>
          <div className="rounded-xl border border-border-dark bg-surface/60 p-3">
            <p className="font-semibold text-text-main mb-1">15 documentadas en esta sección</p>
            <p>Las credenciales restantes (3 de Claude Academy, 2026) son verificables en el perfil oficial de Anthropic.</p>
          </div>
          <div className="rounded-xl border border-gold/30 bg-gold/5 p-3">
            <p className="font-semibold text-text-main mb-1">Power BI · En curso</p>
            <p>Curso de Santander Open Academy en progreso; no se reporta como certificado finalizado.</p>
          </div>
        </div>
    </section>
  );
};

