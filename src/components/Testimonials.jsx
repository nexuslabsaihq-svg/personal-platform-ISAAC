import React from 'react';
import { motion } from 'framer-motion';
import { Quote, ExternalLink, CheckCircle2 } from 'lucide-react';

const LINKEDIN_PROFILE_BASE = 'https://' + 'www.linkedin.com/in/';

const testimonials = [
  {
    name: 'Roberto Nicolás Yutronic Gálvez',
    role: 'Ingeniero Comercial, Docente y Coordinador Crea Empresas',
    institution: 'INACAP Ñuñoa',
    quote:
      'Alumno muy preocupado y decidido por sus objetivos. Persona muy responsable y con pensamiento crítico muy desarrollado, lo cual se agradece en estos tiempos.',
    authorLinkedin: `${LINKEDIN_PROFILE_BASE}roberto-yutronic/`,
    verifyLinkedin: `${LINKEDIN_PROFILE_BASE}isaac-patricio-diaz-14041b3b3/`,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 max-w-6xl mx-auto px-4 sm:px-6 border-t border-[var(--border-color)]/40">
      <div className="space-y-8">
        <div className="space-y-2">
          <p className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
            // 05. Testimonials
          </p>
          <h2 className="text-3xl sm:text-4xl font-sora font-bold tracking-tight text-[var(--text-main)]">
            Referencias & Recomendaciones
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 max-w-3xl">
          {testimonials.map((item) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="w-11 h-11 rounded-xl bg-[var(--border-color)]/50 border border-[var(--border-color)] flex items-center justify-center shrink-0">
                  <Quote size={20} className="text-accent" />
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-dark)] border border-[var(--border-color)] font-mono text-xs text-[var(--text-muted)]">
                  <CheckCircle2 size={12} className="text-accent" />
                  <span>Recomendación verificada en LinkedIn</span>
                </span>
              </div>

              <blockquote className="text-base sm:text-lg leading-relaxed text-[var(--text-main)] font-sora">
                "{item.quote}"
              </blockquote>

              <div className="pt-4 border-t border-[var(--border-color)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="space-y-1">
                  <p className="font-sora font-semibold text-sm sm:text-base text-[var(--text-main)]">
                    {item.name}
                  </p>
                  <p className="font-mono text-xs text-[var(--text-muted)]">
                    {item.role} · {item.institution}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={item.authorLinkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[var(--bg-dark)] border border-[var(--border-color)] hover:border-accent/60 font-mono text-xs text-[var(--text-main)] transition-colors"
                  >
                    <span>Perfil de Roberto Yutronic</span>
                    <ExternalLink size={12} className="text-accent" />
                  </a>
                  <a
                    href={item.verifyLinkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[var(--bg-dark)] border border-[var(--border-color)] hover:border-accent/60 font-mono text-xs text-accent transition-colors"
                  >
                    <span>Verificar recomendación en LinkedIn</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
