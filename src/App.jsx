import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DanteTeaser from './components/DanteTeaser';
import About from './components/About';
import Experience from './components/Experience';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import Process from './components/Process';
import Certifications from './components/Certifications';
import HobbiesLanguages from './components/HobbiesLanguages';
import Testimonials from './components/Testimonials';
import Numbers from './components/Numbers';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SectionDivider from './components/ui/SectionDivider';

const CVPage = lazy(() => import('./pages/CVPage'));
const FinanceNexusPage = lazy(() => import('./pages/FinanceNexusPage'));
const DantePage = lazy(() => import('./pages/DantePage'));

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-app text-text-main flex flex-col items-center justify-center p-6 text-center gap-4">
          <h1 className="font-sora text-2xl font-bold">Ocurrió un error al cargar la vista</h1>
          <p className="text-sm text-text-muted max-w-md">
            Puedes recargar la página o volver al inicio del portafolio.
          </p>
          <a href="/" className="btn-3d px-5 py-2.5 bg-accent text-white text-sm font-semibold">
            Volver al inicio
          </a>
        </div>
      );
    }
    return this.props.children;
  }
}

function PageLoader() {
  return (
    <div className="min-h-screen bg-app flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-2 border-accent/30 border-t-accent animate-spin" />
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="min-h-screen bg-app text-text-main flex flex-col items-center justify-center p-6 text-center gap-4">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">Error 404</p>
      <h1 className="font-sora text-3xl font-bold">Página no encontrada</h1>
      <p className="text-sm text-text-muted max-w-md">
        La ruta solicitada no existe en la plataforma personal de Isaac Pastén.
      </p>
      <Link to="/" className="btn-3d px-5 py-2.5 bg-accent text-white text-sm font-semibold">
        Volver al portafolio
      </Link>
    </div>
  );
}

function MainSite() {
  return (
    <div className="bg-app text-text-main">
      <a href="#home" className="skip-link">
        Saltar al contenido principal
      </a>
      <Navbar />
      <main>
        <Hero />
        <DanteTeaser />
        <SectionDivider fromColor="var(--bg-main)" toColor="var(--bg-surface)" variant="wave" />
        <About />
        <SectionDivider fromColor="var(--bg-surface)" toColor="var(--bg-main)" variant="curve" flip />
        <Experience />
        <SectionDivider fromColor="var(--bg-main)" toColor="var(--bg-surface)" variant="angle" />
        <Portfolio />
        <SectionDivider fromColor="var(--bg-surface)" toColor="var(--bg-main)" variant="angle" />
        <Services />
        <SectionDivider fromColor="var(--bg-main)" toColor="var(--bg-surface)" variant="wave" flip />
        <Numbers />
        <SectionDivider fromColor="var(--bg-surface)" toColor="var(--bg-main)" variant="curve" />
        <Process />
        <SectionDivider fromColor="var(--bg-main)" toColor="var(--bg-surface)" variant="wave" />
        <Certifications />
        <SectionDivider fromColor="var(--bg-surface)" toColor="var(--bg-main)" variant="angle" flip />
        <HobbiesLanguages />
        <SectionDivider fromColor="var(--bg-main)" toColor="var(--bg-surface)" variant="wave" />
        <Testimonials />
        <SectionDivider fromColor="var(--bg-surface)" toColor="var(--bg-main)" variant="curve" />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppErrorBoundary>
      <BrowserRouter>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<MainSite />} />
            <Route path="/cv" element={<CVPage />} />
            <Route path="/finance-nexus" element={<FinanceNexusPage />} />
            <Route path="/dante" element={<DantePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AppErrorBoundary>
  );
}
