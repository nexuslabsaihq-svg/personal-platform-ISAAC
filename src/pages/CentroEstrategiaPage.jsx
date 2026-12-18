import { Link } from 'react-router-dom';

export default function CentroEstrategiaPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-dark)] text-white">
      <header className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[var(--bg-card)]">
        <h1 className="text-base sm:text-lg font-semibold tracking-tight">
          Centro de Estrategia & CV Maestro
        </h1>
        <Link
          to="/"
          className="text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          ← Volver al inicio
        </Link>
      </header>
      <iframe
        src="/centro_de_estrategia_cv_trazabilidad_cuadernos_isaac_patricio_past_n_d_az.html"
        title="Centro de Estrategia CV"
        className="w-full min-h-[100vh] flex-1 border-0"
      />
    </div>
  );
}
