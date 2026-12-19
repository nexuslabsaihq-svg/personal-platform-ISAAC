import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, ShieldCheck } from 'lucide-react';

export default function DanteTeaser() {
  return (
    <section
      id="dante"
      aria-labelledby="dante-title"
      className="relative py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-3xl border border-violet-custom/25 bg-gradient-to-br from-violet-custom/10 via-transparent to-accent/10 p-5 shadow-sm sm:p-8 lg:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div className="space-y-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-custom">
                // Proyecto insignia · 2026
              </p>
              <h2
                id="dante-title"
                className="font-sora text-2xl font-bold leading-tight tracking-tight text-text-main sm:text-3xl"
              >
                La Casa de Dante y Dante AI Core
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-text-muted">
                Un ecosistema que junta la tradición clásica con la inteligencia
                artificial: una aplicación con identidad propia y un cerebro
                multi-agente que propone, automatiza y entrega con auditoría
                previa y supervisión humana.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/dante"
                  className="btn-3d inline-flex items-center gap-2 rounded-full bg-violet-custom px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  Explorar Dante
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  to="/finance-nexus"
                  className="btn-3d inline-flex items-center gap-2 rounded-full border border-accent/40 bg-surface px-5 py-2.5 text-sm font-semibold text-text-main transition-colors hover:border-accent"
                >
                  Acceso a Finance Nexus
                  <ExternalLink size={16} aria-hidden="true" />
                </Link>
              </div>
              <p className="flex items-start gap-2 text-[11px] leading-relaxed text-text-muted">
                <ShieldCheck
                  size={14}
                  className="mt-0.5 shrink-0 text-green-custom"
                  aria-hidden="true"
                />
                Repositorios públicos para revisar arquitectura y documentación;
                el entorno de ejecución se define con credenciales propias.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <img
                src="/images/dante-casa-dante-01.jpg"
                alt="La Casa de Dante: biblioteca clásica, busto de Dante y holograma de cerebro."
                className="h-44 w-full rounded-2xl border border-border-dark object-cover sm:h-52 lg:h-full"
               
              />
              <img
                src="/images/dante-ai-core-01.jpg"
                alt="Dante AI Core: mansión con biblioteca y pantalla holográfica de capacidades."
                className="h-44 w-full rounded-2xl border border-border-dark object-cover sm:h-52 lg:h-full"
               
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}