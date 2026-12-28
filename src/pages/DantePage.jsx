import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Brain,
  Cpu,
  Code2,
  Github,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
  CheckCircle2,
  ExternalLink,
  Rocket,
} from 'lucide-react';
import RevealOnScroll from '../components/ui/RevealOnScroll';

const PILLARS = [
  {
    icon: BookOpen,
    title: 'Tradición que inspira',
    text: 'Dante Alighieri, la literatura, la filosofía y la memoria cultural como base del razonamiento: no un adorno, sino el material con el que se piensa.',
  },
  {
    icon: Cpu,
    title: 'Tecnología que potencia',
    text: 'Agentes, automatización y orquestación para que el trabajo operativo y analítico circule más rápido y con menos repetición.',
  },
  {
    icon: Sparkles,
    title: 'Ideas que trascienden',
    text: 'Un sistema que aprende de sus entregables, se audita y mejora: de la idea al artefacto verificable.',
  },
];

const CEREBRO = {
  name: 'Dante AI Core',
  repo: 'github.com/isaacipp1709-cloud/Dante-AI-Core',
  role: 'El cerebro puro: modelo cognitivo, instrucciones, neuronas y auditoría. Sin interfaz de usuario directa.',
  points: [
    'Trinidad de conciencia: Infinity Black (ética y gobierno), Nostradamus (triaje y enrutamiento) y Dante (ejecución y voz).',
    '8 órganos mayores inspirados en John von Neumann: Gauss (precisión numérica), Pascal (liquidez), Anubis (software y seguridad), Horus (mercado y unit economics), Ramanujan (sinapsis), Breathing Canvas (escalabilidad), Atenea (cumplimiento) y Dante Ejecutor (entregables).',
    '37 neuronas especializadas en finanzas, matemáticas, software, estrategia, comunicación, calidad y derecho.',
    'System prompt maestro v4.0 con guardarraíles anti-alucinación y 6 filtros de validación pre-entrega.',
    'Orquestador en JavaScript sandbox y preset LibreChat para inferencia con parámetros estables.',
  ],
};

const CASA = {
  name: 'La Casa de Dante',
  repo: 'github.com/isaacipp1709-cloud/la-casa-de-dante',
  role: 'La casa: aplicación web que encapsula el cerebro, gestiona conexiones de API y expone la experiencia interactiva.',
  points: [
    'Next.js 14 (App Router), React y Tailwind con diseño oscuro y visualmente coherente.',
    'Capa de conexiones y proveedores (Groq y otras APIs) con selección explícita de modelo y modo degradado visible.',
    'Supabase para datos y autenticación, con políticas RLS y control de acceso del propietario.',
    'Validación con Zod, tests de propagación y pruebas de seguridad y continuidad de conversación.',
    'Despliegue en Vercel con política de costos cero y variables de entorno separadas.',
  ],
};

const ARCH = [
  {
    step: '01',
    title: 'Usuario / interfaz',
    text: 'La Casa de Dante presenta la conversación, el historial y las conexiones de proveedor.',
  },
  {
    step: '02',
    title: 'Bridge y orquestación',
    text: 'La aplicación envía la petición, valida esquemas y decide el proveedor o el fallback. Nada se simula como real sin marcarlo.',
  },
  {
    step: '03',
    title: 'Dante AI Core',
    text: 'El cerebro aplica triaje, asigna una neurona líder y hasta dos soportes, y ejecuta la tarea con las instrucciones y guardarraíles.',
  },
  {
    step: '04',
    title: 'Auditoría y entrega',
    text: 'Antes de liberar, el sistema revisa alucinaciones, análisis documental y artefactos funcionales; si falla, corrige o declara el límite.',
  },
];

const STACK = [
  ['Frontend / app', 'Next.js 14 App Router, React 18, Tailwind CSS'],
  ['Estudio cerebral', 'Markdown estructurado, JS sandbox y preset LibreChat'],
  ['Datos y acceso', 'Supabase (Postgres + RLS) y sesión de propietario'],
  ['Modelos', 'Groq Cloud (free tier) y proveedores configurables por entorno'],
  ['Validación', 'Zod, tests de integración y suite de seguridad'],
  ['Despliegue', 'Vercel con variables de entorno y build reproducible'],
];

const REPOS_WORK = [
  'Clona los dos repositorios en el mismo workspace para leerlos juntos: el cerebro y la casa.',
  'Lee primero README.md, ARCHITECTURE.md y PROJECT_CONTINUITY.md antes de tocar código.',
  'Instala dependencias, crea .env.local a partir de .env.example y nunca subas archivos con secretos a Git.',
  'Ejecuta build y tests en local; si algo falla, documenta el fallo antes de cambiar nada.',
  'Trabaja en ramas separadas y abre pull requests con un motivo claro y una prueba que lo respalde.',
  'Para el repositorio de prompts (x1xhlol): úsalo como biblioteca de referencia, no como código. No copies prompts ajenos con datos personales ni secretos.',
];

const ROADMAP = [
  'Documentar el flujo real de despliegue en Vercel con las variables necesarias.',
  'Completar la verificación de build y suite de tests en un entorno limpio.',
  'Definir un ejemplo documentado de caso de uso de negocio (p. ej. conciliación o control de gestión).',
  'Agregar una guía de usuario breve para quien consulte el sistema.',
  'Revisar seguridad: secretos, permisos de GitHub, acceso al propietario y modo degradado.',
];

export default function DantePage() {
  useEffect(() => {
    document.title = 'Dante AI Core / La Casa de Dante | Isaac Patricio Pastén Díaz';
  }, []);

  return (
    <div className="min-h-screen bg-[#080A12] text-slate-200">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080A12]/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            <ArrowLeft size={16} />
            Volver al portafolio
          </Link>
          <span className="hidden text-[11px] uppercase tracking-[0.18em] text-slate-500 sm:block">
            Proyecto insignia · 2026
          </span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 pb-20">
        {/* HERO */}
        <section className="pt-10 sm:pt-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-[11px] font-medium text-purple-300">
            <Brain size={13} />
            La Casa de Dante · Dante AI Core
          </div>

          <h1 className="mt-5 max-w-3xl font-sora text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
            Un ecosistema que junta la{' '}
            <span className="bg-gradient-to-r from-purple-300 via-fuchsia-300 to-amber-200 bg-clip-text text-transparent">
              tradición clásica
            </span>{' '}
            con la inteligencia artificial.
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            La Casa de Dante es la marca y la aplicación; Dante AI Core es el cerebro.
            Juntos convierten conocimiento, instrucciones y herramientas en un sistema
            que piensa, propone y entrega — con supervisión humana y auditoría antes de cada resultado.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              ['Dos repositorios', 'Cerebro + aplicación, diseñados para trabajar en conjunto.'],
              ['37 neuronas', 'Especialistas por dominio dentro de una arquitectura de 8 órganos.'],
              ['Auditoría previa', 'Filtros de validación antes de liberar cualquier entrega.'],
            ].map(([title, text]) => (
              <div
                key={title}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
              >
                <p className="text-xs font-semibold text-white">{title}</p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-slate-400">{text}</p>
              </div>
            ))}
          </div>

          {/* IMÁGENES */}
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <RevealOnScroll className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
              <img
                src="/images/dante-casa-dante-01.jpg"
                alt="Gráfico de La Casa de Dante: biblioteca clásica, busto de Dante, holograma de cerebro y pilares Tradición, Tecnología e Ideas."
                className="h-auto w-full object-cover"
                loading="lazy"
              />
              <div className="flex items-start gap-2.5 p-4">
                <BookOpen size={16} className="mt-0.5 shrink-0 text-purple-300" />
                <div>
                  <p className="text-xs font-semibold text-white">La Casa de Dante · identidad</p>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-slate-400">
                    La tradición como punto de partida y la tecnología como puente:
                    cultura, conocimiento e innovación en una misma propuesta.
                  </p>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.08} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
              <img
                src="/images/dante-ai-core-01.jpg"
                alt="Gráfico de Dante AI Core: mansion con biblioteca, pantalla holográfica con seis capacidades y eslogan Piensa, Crea, Automatiza."
                className="h-auto w-full object-cover"
                loading="lazy"
              />
              <div className="flex items-start gap-2.5 p-4">
                <Brain size={16} className="mt-0.5 shrink-0 text-purple-300" />
                <div>
                  <p className="text-xs font-semibold text-white">Dante AI Core · sistema</p>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-slate-400">
                    La operación: inteligencia artificial, agentes, automatización,
                    productividad, ecosistema y mejora continua.
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* PILLARES */}
        <section className="mt-14">
          <h2 className="font-sora text-xl font-bold text-white sm:text-2xl">El concepto</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Tres principios que ordenan todo el proyecto y se reflejan en la arquitectura.
          </p>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {PILLARS.map((item, i) => (
              <RevealOnScroll key={item.title} delay={i * 0.06}>
                <div className="h-full rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <item.icon size={18} className="text-purple-300" />
                  <h3 className="mt-3 text-sm font-semibold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-400">{item.text}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </section>

        {/* DOS REPOSITORIOS */}
        <section className="mt-14">
          <h2 className="font-sora text-xl font-bold text-white sm:text-2xl">
            Dos repositorios, una misma mente
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            El cerebro decide; la casa muestra y conecta. Separarlos permite evolucionar cada pieza sin romper la otra.
          </p>

          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            <RevealOnScroll>
              <div className="flex h-full flex-col rounded-2xl border border-purple-500/25 bg-purple-500/[0.06] p-5">
                <div className="flex items-center gap-2">
                  <Brain size={18} className="text-purple-300" />
                  <h3 className="font-sora text-base font-semibold text-white">{CEREBRO.name}</h3>
                </div>
                <p className="mt-1 font-mono text-[10.5px] text-slate-500">{CEREBRO.repo}</p>
                <p className="mt-3 text-[12px] leading-relaxed text-slate-300">{CEREBRO.role}</p>
                <ul className="mt-3 space-y-2 text-[11.5px] leading-relaxed text-slate-400">
                  {CEREBRO.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-purple-400" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="https://github.com/isaacipp1709-cloud/Dante-AI-Core"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 self-start text-xs font-semibold text-purple-300 hover:text-purple-200"
                >
                  <Github size={14} /> Ver repositorio
                  <ExternalLink size={11} />
                </a>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.08}>
              <div className="flex h-full flex-col rounded-2xl border border-amber-400/25 bg-amber-400/[0.06] p-5">
                <div className="flex items-center gap-2">
                  <HomeIcon />
                  <h3 className="font-sora text-base font-semibold text-white">{CASA.name}</h3>
                </div>
                <p className="mt-1 font-mono text-[10.5px] text-slate-500">{CASA.repo}</p>
                <p className="mt-3 text-[12px] leading-relaxed text-slate-300">{CASA.role}</p>
                <ul className="mt-3 space-y-2 text-[11.5px] leading-relaxed text-slate-400">
                  {CASA.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-amber-300" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="https://github.com/isaacipp1709-cloud/la-casa-de-dante"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 self-start text-xs font-semibold text-amber-200 hover:text-amber-100"
                >
                  <Github size={14} /> Ver repositorio
                  <ExternalLink size={11} />
                </a>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* ARQUITECTURA */}
        <section className="mt-14">
          <h2 className="font-sora text-xl font-bold text-white sm:text-2xl">Cómo fluye el sistema</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Una cadena corta y trazable: cada paso tiene una responsabilidad y un punto de validación.
          </p>
          <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {ARCH.map((a, i) => (
              <RevealOnScroll key={a.step} delay={i * 0.05}>
                <div className="group h-full rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-purple-400/40">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-purple-300">{a.step}</span>
                    {i < ARCH.length - 1 && (
                      <span className="hidden text-white/20 lg:block">→</span>
                    )}
                  </div>
                  <h3 className="mt-2 text-sm font-semibold text-white">{a.title}</h3>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">{a.text}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="flex gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-emerald-300" />
              <div>
                <p className="text-xs font-semibold text-white">Gobierno y ética</p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-slate-400">
                  Una capa explícita custodia la verdad técnica, la lealtad al propietario y la honestidad sobre lo que el sistema no puede hacer.
                </p>
              </div>
            </div>
            <div className="flex gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <Workflow size={18} className="mt-0.5 shrink-0 text-sky-300" />
              <div>
                <p className="text-xs font-semibold text-white">Trabajo por neuronas</p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-slate-400">
                  Cada tarea se asigna a una neurona líder y hasta dos soportes para evitar colisiones y mejorar la precisión.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* STACK */}
        <section className="mt-14">
          <h2 className="font-sora text-xl font-bold text-white sm:text-2xl">Cómo está construido</h2>
          <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
            <div className="grid gap-px bg-white/10 sm:grid-cols-2">
              {STACK.map(([k, v]) => (
                <div key={k} className="bg-[#0B0E18] p-4">
                  <p className="text-[10px] uppercase tracking-[0.14em] text-purple-300">{k}</p>
                  <p className="mt-1 text-[12px] leading-relaxed text-slate-300">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* REPOSITORIOS INSTALADOS / CÓMO TRABAJAR */}
        <section className="mt-14">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <Terminal size={18} className="text-purple-300" />
              <h2 className="font-sora text-lg font-semibold text-white">
                Repositorios instalados y cómo trabajar con ellos
              </h2>
            </div>
            <p className="mt-2 max-w-3xl text-[12.5px] leading-relaxed text-slate-400">
              Ya están disponibles en el entorno de trabajo: el cerebro, la casa y una biblioteca
              de prompts y configuraciones de herramientas de IA. La idea no es copiar código,
              sino entender patrones y aplicarlos a proyectos propios, con verificación y responsabilidad sobre cada entrega.
            </p>

            <div className="mt-4 grid gap-3 lg:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-[#0B0E18] p-4">
                <div className="flex items-center gap-2">
                  <Github size={15} className="text-purple-300" />
                  <p className="text-xs font-semibold text-white">Dante AI Core</p>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                  Cerebro: instrucciones, 37 neuronas, órganos, auditoría y orquestador.
                  Se estudia como especificación de un sistema cognitivo.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0B0E18] p-4">
                <div className="flex items-center gap-2">
                  <Code2 size={15} className="text-sky-300" />
                  <p className="text-xs font-semibold text-white">La Casa de Dante</p>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                  Aplicación Next.js que encapsula el cerebro, gestiona proveedores y expone la experiencia.
                  Se estudia como ejemplo de integración y despliegue.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0B0E18] p-4">
                <div className="flex items-center gap-2">
                  <Lightbulb size={15} className="text-amber-300" />
                  <p className="text-xs font-semibold text-white">Prompts de herramientas de IA</p>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                  Biblioteca recopilada de system prompts y modelos de distintas herramientas.
                  Sirve de referencia para estructura, delimitación de rol y validación.
                </p>
              </div>
            </div>

            <ol className="mt-4 space-y-2 text-[12px] leading-relaxed text-slate-300">
              {REPOS_WORK.map((step, i) => (
                <li key={step} className="flex gap-2.5">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-purple-500/20 text-[9px] font-bold text-purple-200">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-400/25 bg-amber-400/[0.07] p-3.5">
              <ShieldCheck size={16} className="mt-0.5 shrink-0 text-amber-300" />
              <p className="text-[11.5px] leading-relaxed text-amber-100/90">
                <strong className="font-semibold">Seguridad y propiedad:</strong> los prompts de terceros
                pueden contener configuraciones sensibles o material ajeno. No los reubiques en producción,
                no pegues secretos y cita la fuente cuando uses una idea. El código propio se trabaja en ramas
                y se revisa antes de integrarse.
              </p>
            </div>
          </div>
        </section>

        {/* ROADMAP */}
        <section className="mt-14">
          <div className="flex items-center gap-2">
            <Rocket size={18} className="text-purple-300" />
            <h2 className="font-sora text-lg font-semibold text-white">Siguientes pasos</h2>
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {ROADMAP.map((item, i) => (
              <div
                key={item}
                className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-purple-400/40 text-[10px] font-semibold text-purple-200">
                  {i + 1}
                </span>
                <p className="text-[12px] leading-relaxed text-slate-300">{item}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mt-14 rounded-2xl border border-purple-500/30 bg-gradient-to-r from-purple-500/15 via-fuchsia-500/10 to-amber-400/10 p-6">
          <h2 className="font-sora text-xl font-bold text-white">Ver el sistema en funcionamiento</h2>
          <p className="mt-2 max-w-2xl text-[12.5px] leading-relaxed text-slate-300">
            Los repositorios están públicos para revisar arquitectura, instrucciones y pruebas.
            Si quieres replicar el entorno o adaptarlo a un caso concreto, el siguiente paso
            es definir el flujo, las credenciales y las pruebas de aceptación.
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <a
              href="https://github.com/isaacipp1709-cloud/Dante-AI-Core"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-3d inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#0B0E14] transition-opacity hover:opacity-90"
            >
              <Github size={15} /> Dante AI Core
            </a>
            <a
              href="https://github.com/isaacipp1709-cloud/la-casa-de-dante"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-3d inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-white/50"
            >
              <Github size={15} /> La Casa de Dante
            </a>
            <Link
              to="/finance-nexus"
              className="btn-3d inline-flex items-center gap-2 rounded-full bg-violet-custom px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              <ExternalLink size={15} /> Acceso a Finance Nexus
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-slate-300 transition-colors hover:text-white"
            >
              <ArrowLeft size={14} /> Volver al portafolio
            </Link>
          </div>
        </section>

        <footer className="mt-10 border-t border-white/10 pt-5 text-[11px] text-slate-500">
          La Casa de Dante · Dante AI Core — arquitectura, documentación y código del proyecto.
        </footer>
      </main>
    </div>
  );
}

function HomeIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-amber-300"
      aria-hidden="true"
    >
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}