import React from 'react';
import { MapPin, Mail, Calendar, User, ChevronRight, Zap, Sparkles } from 'lucide-react';
import RevealOnScroll from './ui/RevealOnScroll';

const QUICK_INFO = [
  { icon: User, label: 'Nombre', value: 'Isaac Patricio Pastén Díaz' },
  { icon: MapPin, label: 'Ubicación', value: 'Santiago, Región Metropolitana, Chile' },
  { icon: Mail, label: 'Email', value: 'isaacipp1709@gmail.com' },
  { icon: Calendar, label: 'Disponibilidad', value: 'Práctica Profesional (360h) · Disponible' },
];

const EXPERTISES = [
  {
    id: 'admin',
    shortLabel: 'Gestión Admin. & Facturación',
    title: 'Gestión Administrativa & Facturación',
    level: 88,
    color: '#38bdf8',
    textClass: 'text-accent',
    detail: 'Validación de facturas, órdenes de compra, depósitos, inventarios y control (práctica académica en HCMFRONT, APGP01).',
  },
  {
    id: 'pos',
    shortLabel: 'Operación Comercial & POS',
    title: 'Operación Comercial & Caja POS',
    level: 92,
    color: '#f59e0b',
    textClass: 'text-gold',
    detail: 'Cuadratura de caja POS, control de mermas, coordinación de turnos operativos y atención de alto flujo.',
  },
  {
    id: 'data',
    shortLabel: 'Datos (Excel / Power BI)',
    title: 'Análisis de Datos (Excel/Power BI)',
    level: 75,
    color: '#38bdf8',
    textClass: 'text-accent',
    detail: 'Tablas dinámicas, indicadores operativos, reportes de gestión y visualización en Power BI.',
  },
  {
    id: 'ai',
    shortLabel: 'IA Aplicada',
    title: 'IA Aplicada',
    level: 90,
    color: '#a78bfa',
    textClass: 'text-violet-custom',
    detail: 'Uso diario de Gemini, Claude, NotebookLM y automatización de flujos para análisis y auditoría.',
  },
];

function ExpertiseRadarSVG() {
  const cx = 210;
  const cy = 155;
  const maxR = 95;
  const rings = [0.25, 0.5, 0.75, 1];
  const angles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];

  const getPoint = (angle, ratio) => ({
    x: cx + Math.cos(angle) * maxR * ratio,
    y: cy + Math.sin(angle) * maxR * ratio,
  });

  const dataPoints = EXPERTISES.map((item, idx) =>
    getPoint(angles[idx], item.level / 100)
  );
  const polygonPoints = dataPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <div className="w-full">
      <svg
        viewBox="0 0 420 310"
        className="w-full h-auto max-w-[420px] mx-auto select-none"
        role="img"
        aria-label="Gráfico radar unificado de expertises: Gestión Administrativa y Facturación, Operación Comercial y Caja POS, Análisis de Datos e IA Aplicada"
      >
        <defs>
          <linearGradient id="radarFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.32" />
            <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.32" />
          </linearGradient>
        </defs>

        {rings.map((r) => {
          const pts = angles
            .map((a) => {
              const p = getPoint(a, r);
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            })
            .join(' ');
          return (
            <polygon
              key={r}
              points={pts}
              fill="none"
              stroke="rgba(148, 163, 184, 0.2)"
              strokeWidth="1"
            />
          );
        })}

        {angles.map((a, idx) => {
          const outer = getPoint(a, 1);
          return (
            <line
              key={idx}
              x1={cx}
              y1={cy}
              x2={outer.x}
              y2={outer.y}
              stroke="rgba(148, 163, 184, 0.25)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
          );
        })}

        <polygon
          points={polygonPoints}
          fill="url(#radarFill)"
          stroke="#38bdf8"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {dataPoints.map((p, idx) => (
          <g key={EXPERTISES[idx].id}>
            <circle
              cx={p.x}
              cy={p.y}
              r="5"
              fill={EXPERTISES[idx].color}
              stroke="#0f172a"
              strokeWidth="2"
            />
          </g>
        ))}

        <text x={cx} y="24" textAnchor="middle" fill="var(--text-main)" fontSize="12" fontWeight="600">
          Gestión Admin. &amp; Facturación
        </text>
        <text x={cx} y="40" textAnchor="middle" fill="var(--accent)" fontSize="12" fontFamily="monospace" fontWeight="700">
          88%
        </text>

        <text x="320" y={cy - 4} textAnchor="start" fill="var(--text-main)" fontSize="12" fontWeight="600">
          Operación
        </text>
        <text x="320" y={cy + 11} textAnchor="start" fill="var(--text-main)" fontSize="12" fontWeight="600">
          &amp; Caja POS
        </text>
        <text x="320" y={cy + 27} textAnchor="start" fill="var(--gold)" fontSize="12" fontFamily="monospace" fontWeight="700">
          92%
        </text>

        <text x={cx} y="276" textAnchor="middle" fill="var(--text-main)" fontSize="12" fontWeight="600">
          Análisis de Datos (Excel/Power BI)
        </text>
        <text x={cx} y="292" textAnchor="middle" fill="var(--accent)" fontSize="12" fontFamily="monospace" fontWeight="700">
          75%
        </text>

        <text x="100" y={cy - 2} textAnchor="end" fill="var(--text-main)" fontSize="12" fontWeight="600">
          IA Aplicada
        </text>
        <text x="100" y={cy + 14} textAnchor="end" fill="var(--violet-custom)" fontSize="12" fontFamily="monospace" fontWeight="700">
          90%
        </text>
      </svg>

      <div id="skills" className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 scroll-mt-24">
        {EXPERTISES.map((item) => (
          <div
            key={item.id}
            className="p-3 rounded-xl bg-bg-dark/60 border border-border-dark/80"
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-xs font-semibold text-text-primary">
                {item.title}
              </span>
              <span className={`text-xs font-mono font-bold ${item.textClass}`}>
                {item.level}%
              </span>
            </div>
            <p className="text-xs text-text-muted leading-relaxed">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function InfoCard({ item }) {
  const Icon = item.icon;
  return (
    <div className="flex items-start gap-3 p-3.5 rounded-xl bg-surface/60 border border-border-dark hover:border-accent/30 transition-colors">
      <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
        <Icon className="w-4 h-4 text-accent" />
      </div>
      <div>
        <div className="text-xs text-text-muted font-mono uppercase tracking-wider">
          {item.label}
        </div>
        <div className="text-sm text-text-primary font-medium mt-0.5">
          {item.value}
        </div>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="section-container">
        <RevealOnScroll>
          <div className="mb-12">
            <span className="font-mono text-xs text-accent uppercase tracking-widest flex items-center gap-2 mb-3">
              <span className="w-6 h-px bg-accent" />
              01 · Perfil Profesional
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-text-primary tracking-tight">
              Quién soy <span className="text-accent">&amp;</span> Hacia dónde voy
            </h2>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <RevealOnScroll delay={0.1}>
              <div className="p-6 md:p-8 rounded-2xl bg-surface/80 border border-border-dark space-y-4">
                <p className="text-text-secondary leading-relaxed text-base md:text-lg">
                  Soy <strong className="text-text-primary font-semibold">Isaac Patricio Pastén Díaz</strong>,
                  Egresado de <strong className="text-accent font-medium">Ingeniería en Administración de Empresas</strong>{' '}
                  (Defensa de Título Aprobada, <strong className="text-text-primary font-medium">INACAP Sede Ñuñoa</strong>)
                  y <strong className="text-text-primary font-medium">Técnico de Nivel Superior en Administración de Empresas</strong>{' '}
                  (Promedio <strong className="text-gold font-mono">5,9</strong> / <strong className="text-gold font-medium">7,0</strong>),
                  respaldado por <strong className="text-text-primary font-medium">18 credenciales acreditadas</strong>.
                </p>

                <p className="text-text-secondary leading-relaxed">
                  Mi trayectoria integra formación académica sólida con experiencia operativa real en terreno:
                  operé cajas POS de alto flujo, ejecuté cuadraturas y depósitos, controlé inventarios
                  y mermas, y validé facturas y órdenes de compra en entornos comerciales y
                  gastronómicos exigentes. Además, practicé el ERP HCMFRONT en Gestión de Personas
                  (APGP01, nota 6,7) como práctica académica.
                </p>

                <p className="text-text-secondary leading-relaxed">
                  Hoy uno esa base administrativa y operativa con herramientas tecnológicas de análisis de datos
                  (Excel y Power BI) e inteligencia artificial aplicada, transformando procesos manuales en flujos
                  ordenados, medibles y de rápida ejecución para equipos de administración, operaciones y gestión comercial.
                </p>

                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href="#experience"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-bright transition-colors group"
                  >
                    Ver trayectoria completa
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.2}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {QUICK_INFO.map((item) => (
                  <InfoCard key={item.label} item={item} />
                ))}
              </div>
            </RevealOnScroll>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <RevealOnScroll delay={0.15}>
              <div className="p-6 md:p-8 rounded-2xl bg-surface/80 border border-border-dark space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-lg font-bold text-text-primary flex items-center gap-2">
                    <Zap className="w-5 h-5 text-gold" />
                    Mis Expertises
                  </h3>
                  <span className="font-mono text-xs text-text-muted">4 Pilares</span>
                </div>

                <ExpertiseRadarSVG />

                <div className="p-4 rounded-xl bg-violet-custom/10 border border-violet-custom/30 space-y-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-violet-custom">
                    <Sparkles className="w-4 h-4" />
                    IA Aplicada en el Día a Día
                  </div>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    Interactúo diariamente con <strong className="text-text-primary">Gemini</strong>,{' '}
                    <strong className="text-text-primary">Claude</strong>,{' '}
                    <strong className="text-text-primary">NotebookLM</strong> y{' '}
                    <strong className="text-text-primary">automatización de flujos</strong> para
                    analizar datos operativos y financieros, auditar procesos administrativos,
                    sintetizar documentación técnica y acelerar entregas con mayor precisión.
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
