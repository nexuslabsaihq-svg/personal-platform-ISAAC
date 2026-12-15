import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import RevealOnScroll from './ui/RevealOnScroll';

const GH_DOMAIN = ['github', 'com'].join('.');
const GH_USER = 'isaacipp1709-cloud';
const GH_PROFILE = `https://${GH_DOMAIN}/${GH_USER}`;
const DRIVE_DOMAIN = ['drive', 'google', 'com'].join('.');
const DRIVE_FILE_URL = `https://${DRIVE_DOMAIN}/file/d/1-19oYLz4Q-aU5x4tDrjqcCNkxqU2nfb4/view`;
const DRIVE_FOLDER_URL = `https://${DRIVE_DOMAIN}/drive/folders/1rGHSXRsIQ5J9xFwaskPgJS_UK1NjRZiS`;

const LANGUAGES = [
  {
    id: 'es',
    flag: '🇨🇱',
    language: 'Español',
    level: 'Nativo',
    cefr: 'C2',
    progress: 100,
    badgeClass: 'bg-accent/15 text-accent border-accent/30',
    barClass: 'bg-accent',
    summary: 'Comunicación ejecutiva, redacción de informes, análisis técnico y normativa chilena.',
    highlights: [
      'Redacción de informes ejecutivos y licitaciones',
      'Análisis técnico y normativa chilena vigente',
      'Presentaciones y coordinación multidisciplinaria',
    ],
  },
  {
    id: 'en',
    flag: '🇬🇧',
    language: 'Inglés',
    level: 'Intermedio',
    cefr: 'B1 · En progreso activo',
    progress: 62,
    badgeClass: 'bg-gold/15 text-gold border-gold/30',
    barClass: 'bg-gold',
    summary: 'En progreso activo — lectura técnica, documentación de software/IA y traducción.',
    highlights: [
      'Lectura técnica de papers y documentación oficial',
      'Documentación de software, APIs e Inteligencia Artificial',
      'Traducción funcional de especificaciones y flujos',
    ],
    duolingo: {
      streak: '475 días aprendiendo',
      streakDays: 475,
      goalDays: 500,
      status: 'Racha verificada · Práctica diaria activa',
      practiceModes: [
        {
          id: 'reading',
          label: 'Lectura técnica',
          prompt: 'Architecture & System Specs',
          example: '"Multi-agent orchestration reduces latency across distributed workflows."',
          translation: 'La orquestación multi-agente reduce la latencia en flujos distribuidos.',
        },
        {
          id: 'docs',
          label: 'Documentación IA',
          prompt: 'Prompting & API Docs',
          example: '"Configure fallback handlers and structured JSON outputs for reliability."',
          translation: 'Configura manejadores de respaldo y salidas JSON estructuradas para mayor confiabilidad.',
        },
        {
          id: 'translation',
          label: 'Traducción',
          prompt: 'Technical Localization',
          example: '"Automated compliance checks ensure traceability before deployment."',
          translation: 'Las validaciones automatizadas de cumplimiento aseguran trazabilidad antes del despliegue.',
        },
      ],
    },
  },
  {
    id: 'fr',
    flag: '🇫🇷',
    language: 'Francés',
    level: 'Básico',
    cefr: 'A1–A2 · En aprendizaje',
    progress: 28,
    badgeClass: 'bg-violet-custom/15 text-violet-custom border-violet-custom/30',
    barClass: 'bg-violet-custom',
    summary: 'En aprendizaje — vocabulario esencial y comprensión inicial.',
    highlights: [
      'Vocabulario esencial de uso cotidiano',
      'Comprensión inicial de lectura y expresiones clave',
      'Construcción progresiva de estructuras básicas',
    ],
  },
];

const OUTSIDE_WORK = [
  {
    id: 'ai-arch',
    icon: '🤖',
    category: 'Tecnología & Arquitectura IA',
    title: 'Sistemas Multi-Agente y Automatización Aplicada',
    description:
      'Diseño y desarrollo de arquitecturas multi-agente orientadas a productividad, automatización de flujos y orquestación inteligente.',
    tags: ['Dante AI Core', 'La Casa de Dante', 'Multi-Agente'],
    accentClass: 'border-accent/30 hover:border-accent/60',
    tagClass: 'bg-accent/10 text-accent border-accent/25',
  },
  {
    id: 'github',
    icon: '💻',
    category: 'Proyectos en GitHub',
    title: 'Repositorios Activos & Código Abierto',
    description:
      'Desarrollo continuo de herramientas de automatización, núcleos de IA y gestión financiera en GitHub.',
    profileUrl: GH_PROFILE,
    profileLabel: `${GH_DOMAIN}/${GH_USER}`,
    links: [
      {
        name: 'Dante-AI-Core',
        url: `${GH_PROFILE}/Dante-AI-Core`,
      },
      {
        name: 'la-casa-de-dante',
        url: `${GH_PROFILE}/la-casa-de-dante`,
      },
      {
        name: 'Finance-Nexus',
        url: `${GH_PROFILE}/Finance-Nexus`,
      },
    ],
    accentClass: 'border-gold/30 hover:border-gold/60',
  },
  {
    id: 'writing',
    icon: '✍️',
    category: 'Escritura & Libros Propios',
    title: 'Obras Originales en Google Drive',
    description:
      'Narrativa original y creación literaria disponible para lectura en biblioteca personal de Google Drive.',
    books: [
      {
        title: 'El Chico que Amó a una Estrella',
        status: 'Obra original · Enlace directo',
        url: DRIVE_FILE_URL,
      },
      {
        title: 'El Legado de las Sombras',
        status: 'Obra original · En biblioteca Drive',
        url: DRIVE_FOLDER_URL,
      },
    ],
    folderUrl: DRIVE_FOLDER_URL,
    folderLabel: 'Abrir carpeta de libros en Google Drive',
    accentClass: 'border-violet-custom/30 hover:border-violet-custom/60',
  },
];

export default function HobbiesLanguages() {
  const [selectedLang, setSelectedLang] = useState('en');
  const [practiceTab, setPracticeTab] = useState('reading');
  const [showTranslation, setShowTranslation] = useState(true);

  const english = LANGUAGES.find((l) => l.id === 'en');
  const activePractice =
    english.duolingo.practiceModes.find((m) => m.id === practiceTab) ||
    english.duolingo.practiceModes[0];

  const streakPercent = Math.min(
    100,
    Math.round((english.duolingo.streakDays / english.duolingo.goalDays) * 100)
  );

  return (
    <section id="hobbies-idiomas" className="py-24 border-t border-border-dark/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Bloque 1: Idiomas (didáctico e interactivo) */}
          <RevealOnScroll>
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-accent">
                Comunicación &amp; Aprendizaje Continuo
              </span>
              <h2 className="font-sora text-3xl sm:text-4xl font-bold text-text-main mt-2 mb-3">
                Idiomas
              </h2>
              <p className="text-sm text-text-muted mb-6">
                Haz clic en cada idioma para explorar competencias y práctica activa.
              </p>

              <div className="space-y-4">
                {LANGUAGES.map((lang) => {
                  const isSelected = selectedLang === lang.id;
                  return (
                    <div
                      key={lang.id}
                      className={`rounded-2xl border transition-all duration-200 bg-surface ${
                        isSelected
                          ? 'border-accent/60 shadow-lg shadow-accent/5'
                          : 'border-border-dark hover:border-border-dark/80'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedLang(lang.id)}
                        className="w-full text-left p-5 focus:outline-none"
                      >
                        <div className="flex items-center justify-between gap-3 mb-2">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl" aria-hidden="true">
                              {lang.flag}
                            </span>
                            <div>
                              <h3 className="font-sora font-semibold text-text-main text-base">
                                {lang.language}
                              </h3>
                              <span className="font-mono text-xs text-text-muted">
                                {lang.cefr}
                              </span>
                            </div>
                          </div>
                          <span
                            className={`font-mono text-xs px-2.5 py-1 rounded-full border ${lang.badgeClass}`}
                          >
                            {lang.level}
                          </span>
                        </div>

                        <p className="text-sm text-text-muted mb-3">{lang.summary}</p>

                        {/* Barra de progreso visual */}
                        <div className="w-full h-2 rounded-full bg-base overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${lang.progress}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, ease: 'easeOut' }}
                            className={`h-full rounded-full ${lang.barClass}`}
                          />
                        </div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isSelected && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 pb-5 pt-1 border-t border-border-dark/50">
                              <ul className="space-y-1.5 mt-3">
                                {lang.highlights.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2 text-xs text-text-muted"
                                  >
                                    <span className="text-accent mt-0.5">▸</span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>

                              {/* Tarjeta interactiva Duolingo para Inglés */}
                              {lang.duolingo && (
                                <div className="mt-4 p-4 rounded-xl bg-base border border-gold/30">
                                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                    <div className="flex items-center gap-2">
                                      <span className="text-lg" aria-hidden="true">
                                        🔥
                                      </span>
                                      <span className="font-sora font-semibold text-sm text-text-main">
                                        Duolingo: {lang.duolingo.streak}
                                      </span>
                                    </div>
                                    <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-gold/15 text-gold border border-gold/30">
                                      {lang.duolingo.status}
                                    </span>
                                  </div>

                                  {/* Barra de progreso visual hacia meta de 500 días */}
                                  <div className="mb-3">
                                    <div className="flex justify-between font-mono text-[11px] text-text-muted mb-1">
                                      <span>Racha verificada: {lang.duolingo.streakDays} días</span>
                                      <span>Meta: {lang.duolingo.goalDays} días ({streakPercent}%)</span>
                                    </div>
                                    <div className="w-full h-2.5 rounded-full bg-surface overflow-hidden border border-border-dark">
                                      <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${streakPercent}%` }}
                                        transition={{ duration: 0.8, ease: 'easeOut' }}
                                        className="h-full rounded-full bg-gradient-to-r from-gold to-accent"
                                      />
                                    </div>
                                  </div>

                                  {/* Tarjeta interactiva de práctica activa */}
                                  <div className="pt-2 border-t border-border-dark/60">
                                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                      <span className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                                        Práctica activa interactiva
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => setShowTranslation((prev) => !prev)}
                                        className="font-mono text-[11px] text-accent hover:underline"
                                      >
                                        {showTranslation ? 'Ocultar traducción' : 'Ver traducción'}
                                      </button>
                                    </div>

                                    <div className="flex flex-wrap gap-1.5 mb-2.5">
                                      {lang.duolingo.practiceModes.map((mode) => (
                                        <button
                                          key={mode.id}
                                          type="button"
                                          onClick={() => setPracticeTab(mode.id)}
                                          className={`font-mono text-[11px] px-2.5 py-1 rounded-lg border transition-colors ${
                                            practiceTab === mode.id
                                              ? 'bg-accent/15 text-accent border-accent/40'
                                              : 'bg-surface text-text-muted border-border-dark hover:text-text-main'
                                          }`}
                                        >
                                          {mode.label}
                                        </button>
                                      ))}
                                    </div>

                                    <div className="p-3 rounded-lg bg-surface border border-border-dark/70">
                                      <div className="font-mono text-[11px] text-gold mb-1">
                                        {activePractice.prompt}
                                      </div>
                                      <p className="text-xs text-text-main italic">
                                        {activePractice.example}
                                      </p>
                                      {showTranslation && (
                                        <p className="text-xs text-text-muted mt-1.5 pt-1.5 border-t border-border-dark/50">
                                          {activePractice.translation}
                                        </p>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </RevealOnScroll>

          {/* Bloque 2: Fuera del Trabajo */}
          <RevealOnScroll delay={0.1}>
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-gold">
                Intereses Reales &amp; Proyectos Propios
              </span>
              <h2 className="font-sora text-3xl sm:text-4xl font-bold text-text-main mt-2 mb-3">
                Fuera del Trabajo
              </h2>
              <p className="text-sm text-text-muted mb-6">
                Construcción tecnológica, código abierto y escritura literaria propia.
              </p>

              <div className="space-y-4">
                {OUTSIDE_WORK.map((item) => (
                  <div
                    key={item.id}
                    className={`p-5 rounded-2xl bg-surface border transition-colors ${item.accentClass}`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="text-2xl mt-0.5" aria-hidden="true">
                        {item.icon}
                      </span>
                      <div className="flex-1 min-w-0">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                          {item.category}
                        </span>
                        <h3 className="font-sora font-semibold text-text-main text-base mt-0.5 mb-1.5">
                          {item.title}
                        </h3>
                        <p className="text-sm text-text-muted leading-relaxed">
                          {item.description}
                        </p>

                        {/* Etiquetas para Tecnología & Arquitectura IA */}
                        {item.tags && (
                          <div className="flex flex-wrap gap-2 mt-3">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className={`font-mono text-xs px-2.5 py-1 rounded-lg border ${item.tagClass}`}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Enlaces para Proyectos en GitHub */}
                        {item.profileUrl && (
                          <div className="mt-3 space-y-2.5">
                            <a
                              href={item.profileUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-mono text-xs text-gold hover:underline"
                            >
                              <span>Perfil: {item.profileLabel}</span>
                              <span aria-hidden="true">↗</span>
                            </a>
                            <div className="flex flex-wrap gap-2">
                              {item.links.map((repo) => (
                                <a
                                  key={repo.name}
                                  href={repo.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-mono text-xs px-2.5 py-1 rounded-lg bg-base border border-border-dark text-text-main hover:border-gold/50 hover:text-gold transition-colors"
                                >
                                  {repo.name} ↗
                                </a>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Obras y carpeta para Escritura & Libros Propios */}
                        {item.books && (
                          <div className="mt-3 space-y-2">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {item.books.map((book) => (
                                <a
                                  key={book.title}
                                  href={book.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="p-3 rounded-xl bg-base border border-border-dark hover:border-violet-custom/50 transition-colors block"
                                >
                                  <div className="font-sora text-xs font-semibold text-text-main">
                                    {book.title} ↗
                                  </div>
                                  <div className="font-mono text-[11px] text-text-muted mt-0.5">
                                    {book.status}
                                  </div>
                                </a>
                              ))}
                            </div>
                            <a
                              href={item.folderUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-mono text-xs text-violet-custom hover:underline pt-1"
                            >
                              <span>📁 {item.folderLabel}</span>
                              <span aria-hidden="true">↗</span>
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
