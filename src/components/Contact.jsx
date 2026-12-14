import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Linkedin, MapPin, Briefcase, Send, CheckCircle2, Copy, AlertCircle } from 'lucide-react';
import MagneticButton from './ui/MagneticButton';
import RevealOnScroll from './ui/RevealOnScroll';
import { useReducedMotion } from '../hooks/useReducedMotion';

const CONTACT_INFO = [
  {
    icon: Mail,
    label: 'Email directo',
    value: 'isaacipp1709@gmail.com',
    href: 'mailto:isaacipp1709@gmail.com',
    action: 'copy',
    color: 'accent',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn Oficial',
    value: 'isaac-patricio-diaz-14041b3b3',
    href: 'https://www.linkedin.com/in/isaac-patricio-diaz-14041b3b3',
    action: 'link',
    color: 'accent',
  },
  {
    icon: MapPin,
    label: 'Ubicación',
    value: 'Santiago, Región Metropolitana, Chile',
    href: null,
    action: null,
    color: 'accent',
  },
  {
    icon: Briefcase,
    label: 'Disponibilidad',
    value: 'Abierto a nuevas oportunidades',
    href: null,
    action: null,
    color: 'emerald',
    isBadge: true,
  },
];

function ContactInfoCard({ icon: Icon, label, value, href, action, color, isBadge, delay }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const borderColor = color === 'accent' ? 'border-border-dark hover:border-accent/50' : 'border-border-dark';
  const bgColor = color === 'accent' ? 'bg-accent/10' : 'bg-emerald-500/10';
  const textColor = color === 'accent' ? 'text-accent' : 'text-emerald-400';
  const badgeBg = color === 'accent' ? 'bg-accent/5' : 'bg-emerald-950/40 border-emerald-800/40';
  const badgeDot = color === 'accent' ? 'bg-accent' : 'bg-emerald-400';

  return (
    <RevealOnScroll delay={delay}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: delay || 0 }}
        className={`flex items-start gap-4 p-5 rounded-xl bg-surface/80 border ${borderColor} backdrop-blur-sm hover:shadow-card transition-all duration-300 group`}
      >
        {/* Icon box */}
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          className={`w-10 h-10 rounded-lg ${bgColor} border border-border-dark flex items-center justify-center ${textColor} shrink-0 mt-0.5`}
        >
          <Icon size={18} />
        </motion.div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="text-[10px] font-mono text-text-muted uppercase tracking-wider mb-1.5">
            {label}
          </div>

          {isBadge ? (
            <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full ${badgeBg} text-xs font-medium ${textColor}`}>
              <span className={`w-2 h-2 rounded-full ${badgeDot} animate-pulse`} />
              {value}
            </div>
          ) : (
            <div className="flex items-center gap-2 gap-y-1">
              {href ? (
                <a
                  href={href}
                  target={action === 'link' ? '_blank' : undefined}
                  rel={action === 'link' ? 'noreferrer' : undefined}
                  className="text-sm font-mono text-text-main hover:text-accent transition-colors truncate"
                >
                  {value}
                </a>
              ) : (
                <span className="text-sm font-mono text-text-main truncate">{value}</span>
              )}

              {action === 'copy' && (
                <button
                  type="button"
                  onClick={copyToClipboard}
                  className="text-text-muted hover:text-accent transition-colors shrink-0 ml-auto"
                  title="Copiar email"
                  aria-label="Copiar email"
                >
                  <motion.div
                    animate={copied ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 0.3 }}
                  >
                    <Copy size={14} />
                  </motion.div>
                </button>
              )}

              {action === 'link' && (
                <motion.div
                  whileHover={{ x: 2 }}
                  className="text-text-muted group-hover:text-accent transition-colors shrink-0 ml-auto"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </motion.div>
              )}
            </div>
          )}

          {/* Copied feedback */}
          <AnimatePresence>
            {copied && (
              <motion.span
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="text-[10px] text-emerald-400 font-mono block mt-1"
              >
                ✓ Copiado
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </RevealOnScroll>
  );
}

function FormField({ label, id, type = 'text', placeholder, value, onChange, error, delay }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={!reducedMotion ? { opacity: 0, y: 8 } : {}}
      whileInView={!reducedMotion ? { opacity: 1, y: 0 } : {}}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4, delay: delay || 0 }}
      className="space-y-2"
    >
      <label htmlFor={id} className="block text-xs font-mono text-text-muted uppercase tracking-wider">
        {label}
      </label>

      {type === 'textarea' ? (
        <textarea
          id={id}
          rows={4}
          required
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="w-full px-4 py-3 rounded-xl bg-base border border-border-dark text-sm text-text-main placeholder-text-muted/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all duration-200 resize-none"
        />
      ) : (
        <input
          id={id}
          type={type}
          required
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="w-full px-4 py-3 rounded-xl bg-base border border-border-dark text-sm text-text-main placeholder-text-muted/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all duration-200"
        />
      )}

      {/* Error message */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="flex items-center gap-1.5 text-[11px] text-red-400 font-mono"
          >
            <AlertCircle size={12} />
            {error}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const reducedMotion = useReducedMotion();

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'El nombre es requerido';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Email válido requerido';
    if (!formData.subject.trim()) newErrors.subject = 'El asunto es requerido';
    if (!formData.message.trim()) newErrors.message = 'El mensaje es requerido';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);

    // Simula envío (en producción, integrar con backend)
    setTimeout(() => {
      const mailtoUrl = `mailto:isaacipp1709@gmail.com?subject=${encodeURIComponent(
        formData.subject || 'Contacto desde Portafolio'
      )}&body=${encodeURIComponent(
        `Nombre: ${formData.name}\nCorreo: ${formData.email}\n\nMensaje:\n${formData.message}`
      )}`;

      window.open(mailtoUrl, '_blank');
      setSubmitted(true);
      setLoading(false);
      setErrors({});
    }, 600);
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="py-24 max-w-6xl mx-auto px-4 sm:px-6 border-t border-border-dark/40 relative overflow-hidden"
    >
      {/* Fondo decorativo */}
      {!reducedMotion && (
        <motion.div
          className="absolute inset-0 pointer-events-none -z-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-accent/5 blur-3xl" />
          <div className="absolute top-40 left-10 w-72 h-72 rounded-full bg-gold/5 blur-3xl" />
        </motion.div>
      )}

      <div className="space-y-12 relative z-10">
        {/* Header */}
        <RevealOnScroll>
          <motion.div className="space-y-3">
            <p className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
              // 07. Contact
            </p>
            <h2 className="text-3xl sm:text-4xl font-sora font-bold tracking-tight text-text-main">
              Hablemos de nuevos desafíos.
            </h2>
            <p className="text-sm text-text-muted max-w-lg leading-relaxed">
              ¿Buscas un perfil enfocado en gestión ordenada, optimización de procesos y rigor analítico?
              Escríbeme directamente y conversemos sobre tu proyecto.
            </p>
          </motion.div>
        </RevealOnScroll>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* COLUMNA IZQUIERDA: Contact Info */}
          <div className="lg:col-span-5 space-y-4">
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-lg font-sora font-semibold text-text-main mb-6"
            >
              Canales de contacto
            </motion.h3>

            <div className="space-y-3">
              {CONTACT_INFO.map((info, i) => (
                <ContactInfoCard key={info.label} {...info} delay={0.1 + i * 0.08} />
              ))}
            </div>
{/* Tarjeta Contacto Directo por WhatsApp */}
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-5 space-y-4"><div className="flex items-center justify-between gap-3"><div><p className="text-xs uppercase tracking-wider text-emerald-400 font-semibold">💬📱🟢 Contacto Directo por WhatsApp</p><h4 className="text-lg font-sora font-bold text-text-main mt-1">Isaac Pastén</h4></div><span className="text-2xl" aria-hidden="true">💬</span></div><div className="flex flex-col sm:flex-row items-center gap-4"><a href="https:/wa.me/qr/364IZDALOTRMP1" target="_blank" rel="noopener noreferrer" className="bg-white p-2 rounded-xl shadow-md hover:scale-105 transition-transform shrink-0" title="Escanear o abrir WhatsApp de Isaac Pastén">
              /<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 37 37" width="128" height="128" className="block" stroke="none">
	<rect width="100%" height="100%" fill="#FFFFFF"/>
	<path d="M4,4h1v1h-1z M5,4h1v1h-1z M6,4h1v1h-1z M7,4h1v1h-1z M8,4h1v1h-1z M9,4h1v1h-1z M10,4h1v1h-1z M13,4h1v1h-1z M14,4h1v1h-1z M16,4h1v1h-1z M17,4h1v1h-1z M19,4h1v1h-1z M20,4h1v1h-1z M21,4h1v1h-1z M23,4h1v1h-1z M26,4h1v1h-1z M27,4h1v1h-1z M28,4h1v1h-1z M29,4h1v1h-1z M30,4h1v1h-1z M31,4h1v1h-1z M32,4h1v1h-1z M4,5h1v1h-1z M10,5h1v1h-1z M13,5h1v1h-1z M14,5h1v1h-1z M16,5h1v1h-1z M18,5h1v1h-1z M20,5h1v1h-1z M21,5h1v1h-1z M23,5h1v1h-1z M24,5h1v1h-1z M26,5h1v1h-1z M32,5h1v1h-1z M4,6h1v1h-1z M6,6h1v1h-1z M7,6h1v1h-1z M8,6h1v1h-1z M10,6h1v1h-1z M12,6h1v1h-1z M16,6h1v1h-1z M17,6h1v1h-1z M19,6h1v1h-1z M20,6h1v1h-1z M21,6h1v1h-1z M24,6h1v1h-1z M26,6h1v1h-1z M28,6h1v1h-1z M29,6h1v1h-1z M30,6h1v1h-1z M32,6h1v1h-1z M4,7h1v1h-1z M6,7h1v1h-1z M7,7h1v1h-1z M8,7h1v1h-1z M10,7h1v1h-1z M14,7h1v1h-1z M15,7h1v1h-1z M16,7h1v1h-1z M17,7h1v1h-1z M18,7h1v1h-1z M19,7h1v1h-1z M22,7h1v1h-1z M26,7h1v1h-1z M28,7h1v1h-1z M29,7h1v1h-1z M30,7h1v1h-1z M32,7h1v1h-1z M4,8h1v1h-1z M6,8h1v1h-1z M7,8h1v1h-1z M8,8h1v1h-1z M10,8h1v1h-1z M12,8h1v1h-1z M13,8h1v1h-1z M14,8h1v1h-1z M15,8h1v1h-1z M17,8h1v1h-1z M18,8h1v1h-1z M22,8h1v1h-1z M24,8h1v1h-1z M26,8h1v1h-1z M28,8h1v1h-1z M29,8h1v1h-1z M30,8h1v1h-1z M32,8h1v1h-1z M4,9h1v1h-1z M10,9h1v1h-1z M12,9h1v1h-1z M13,9h1v1h-1z M15,9h1v1h-1z M16,9h1v1h-1z M18,9h1v1h-1z M21,9h1v1h-1z M22,9h1v1h-1z M23,9h1v1h-1z M26,9h1v1h-1z M32,9h1v1h-1z M4,10h1v1h-1z M5,10h1v1h-1z M6,10h1v1h-1z M7,10h1v1h-1z M8,10h1v1h-1z M9,10h1v1h-1z M10,10h1v1h-1z M12,10h1v1h-1z M14,10h1v1h-1z M16,10h1v1h-1z M18,10h1v1h-1z M20,10h1v1h-1z M22,10h1v1h-1z M24,10h1v1h-1z M26,10h1v1h-1z M27,10h1v1h-1z M28,10h1v1h-1z M29,10h1v1h-1z M30,10h1v1h-1z M31,10h1v1h-1z M32,10h1v1h-1z M13,11h1v1h-1z M15,11h1v1h-1z M18,11h1v1h-1z M19,11h1v1h-1z M21,11h1v1h-1z M5,12h1v1h-1z M8,12h1v1h-1z M10,12h1v1h-1z M12,12h1v1h-1z M13,12h1v1h-1z M16,12h1v1h-1z M17,12h1v1h-1z M19,12h1v1h-1z M20,12h1v1h-1z M23,12h1v1h-1z M25,12h1v1h-1z M27,12h1v1h-1z M28,12h1v1h-1z M30,12h1v1h-1z M4,13h1v1h-1z M6,13h1v1h-1z M7,13h1v1h-1z M9,13h1v1h-1z M12,13h1v1h-1z M14,13h1v1h-1z M17,13h1v1h-1z M19,13h1v1h-1z M21,13h1v1h-1z M22,13h1v1h-1z M23,13h1v1h-1z M27,13h1v1h-1z M28,13h1v1h-1z M29,13h1v1h-1z M30,13h1v1h-1z M31,13h1v1h-1z M32,13h1v1h-1z M4,14h1v1h-1z M7,14h1v1h-1z M8,14h1v1h-1z M9,14h1v1h-1z M10,14h1v1h-1z M11,14h1v1h-1z M12,14h1v1h-1z M15,14h1v1h-1z M16,14h1v1h-1z M18,14h1v1h-1z M19,14h1v1h-1z M20,14h1v1h-1z M21,14h1v1h-1z M22,14h1v1h-1z M24,14h1v1h-1z M25,14h1v1h-1z M27,14h1v1h-1z M28,14h1v1h-1z M29,14h1v1h-1z M30,14h1v1h-1z M32,14h1v1h-1z M6,15h1v1h-1z M8,15h1v1h-1z M9,15h1v1h-1z M12,15h1v1h-1z M14,15h1v1h-1z M16,15h1v1h-1z M17,15h1v1h-1z M18,15h1v1h-1z M19,15h1v1h-1z M20,15h1v1h-1z M21,15h1v1h-1z M22,15h1v1h-1z M23,15h1v1h-1z M24,15h1v1h-1z M25,15h1v1h-1z M27,15h1v1h-1z M28,15h1v1h-1z M31,15h1v1h-1z M32,15h1v1h-1z M4,16h1v1h-1z M5,16h1v1h-1z M10,16h1v1h-1z M12,16h1v1h-1z M13,16h1v1h-1z M14,16h1v1h-1z M15,16h1v1h-1z M18,16h1v1h-1z M20,16h1v1h-1z M21,16h1v1h-1z M24,16h1v1h-1z M27,16h1v1h-1z M32,16h1v1h-1z M4,17h1v1h-1z M8,17h1v1h-1z M12,17h1v1h-1z M16,17h1v1h-1z M19,17h1v1h-1z M21,17h1v1h-1z M22,17h1v1h-1z M26,17h1v1h-1z M28,17h1v1h-1z M30,17h1v1h-1z M31,17h1v1h-1z M32,17h1v1h-1z M5,18h1v1h-1z M10,18h1v1h-1z M12,18h1v1h-1z M14,18h1v1h-1z M15,18h1v1h-1z M18,18h1v1h-1z M19,18h1v1h-1z M20,18h1v1h-1z M21,18h1v1h-1z M22,18h1v1h-1z M24,18h1v1h-1z M26,18h1v1h-1z M28,18h1v1h-1z M31,18h1v1h-1z M32,18h1v1h-1z M6,19h1v1h-1z M7,19h1v1h-1z M8,19h1v1h-1z M9,19h1v1h-1z M11,19h1v1h-1z M13,19h1v1h-1z M14,19h1v1h-1z M15,19h1v1h-1z M16,19h1v1h-1z M17,19h1v1h-1z M18,19h1v1h-1z M20,19h1v1h-1z M21,19h1v1h-1z M22,19h1v1h-1z M23,19h1v1h-1z M24,19h1v1h-1z M25,19h1v1h-1z M26,19h1v1h-1z M27,19h1v1h-1z M29,19h1v1h-1z M10,20h1v1h-1z M12,20h1v1h-1z M14,20h1v1h-1z M16,20h1v1h-1z M17,20h1v1h-1z M23,20h1v1h-1z M24,20h1v1h-1z M25,20h1v1h-1z M27,20h1v1h-1z M28,20h1v1h-1z M31,20h1v1h-1z M32,20h1v1h-1z M4,21h1v1h-1z M5,21h1v1h-1z M6,21h1v1h-1z M7,21h1v1h-1z M14,21h1v1h-1z M15,21h1v1h-1z M16,21h1v1h-1z M18,21h1v1h-1z M20,21h1v1h-1z M23,21h1v1h-1z M27,21h1v1h-1z M28,21h1v1h-1z M30,21h1v1h-1z M32,21h1v1h-1z M8,22h1v1h-1z M10,22h1v1h-1z M12,22h1v1h-1z M13,22h1v1h-1z M14,22h1v1h-1z M15,22h1v1h-1z M16,22h1v1h-1z M17,22h1v1h-1z M18,22h1v1h-1z M20,22h1v1h-1z M21,22h1v1h-1z M22,22h1v1h-1z M30,22h1v1h-1z M32,22h1v1h-1z M11,23h1v1h-1z M13,23h1v1h-1z M15,23h1v1h-1z M21,23h1v1h-1z M22,23h1v1h-1z M24,23h1v1h-1z M27,23h1v1h-1z M28,23h1v1h-1z M4,24h1v1h-1z M5,24h1v1h-1z M6,24h1v1h-1z M7,24h1v1h-1z M10,24h1v1h-1z M11,24h1v1h-1z M13,24h1v1h-1z M14,24h1v1h-1z M16,24h1v1h-1z M17,24h1v1h-1z M18,24h1v1h-1z M19,24h1v1h-1z M20,24h1v1h-1z M21,24h1v1h-1z M22,24h1v1h-1z M24,24h1v1h-1z M25,24h1v1h-1z M26,24h1v1h-1z M27,24h1v1h-1z M28,24h1v1h-1z M31,24h1v1h-1z M32,24h1v1h-1z M12,25h1v1h-1z M13,25h1v1h-1z M15,25h1v1h-1z M18,25h1v1h-1z M19,25h1v1h-1z M20,25h1v1h-1z M22,25h1v1h-1z M24,25h1v1h-1z M28,25h1v1h-1z M30,25h1v1h-1z M32,25h1v1h-1z M4,26h1v1h-1z M5,26h1v1h-1z M6,26h1v1h-1z M7,26h1v1h-1z M8,26h1v1h-1z M9,26h1v1h-1z M10,26h1v1h-1z M13,26h1v1h-1z M14,26h1v1h-1z M15,26h1v1h-1z M17,26h1v1h-1z M18,26h1v1h-1z M19,26h1v1h-1z M21,26h1v1h-1z M23,26h1v1h-1z M24,26h1v1h-1z M26,26h1v1h-1z M28,26h1v1h-1z M31,26h1v1h-1z M32,26h1v1h-1z M4,27h1v1h-1z M10,27h1v1h-1z M13,27h1v1h-1z M14,27h1v1h-1z M16,27h1v1h-1z M18,27h1v1h-1z M19,27h1v1h-1z M20,27h1v1h-1z M21,27h1v1h-1z M23,27h1v1h-1z M24,27h1v1h-1z M28,27h1v1h-1z M29,27h1v1h-1z M31,27h1v1h-1z M4,28h1v1h-1z M6,28h1v1h-1z M7,28h1v1h-1z M8,28h1v1h-1z M10,28h1v1h-1z M12,28h1v1h-1z M13,28h1v1h-1z M14,28h1v1h-1z M15,28h1v1h-1z M17,28h1v1h-1z M21,28h1v1h-1z M22,28h1v1h-1z M23,28h1v1h-1z M24,28h1v1h-1z M25,28h1v1h-1z M26,28h1v1h-1z M27,28h1v1h-1z M28,28h1v1h-1z M4,29h1v1h-1z M6,29h1v1h-1z M7,29h1v1h-1z M8,29h1v1h-1z M10,29h1v1h-1z M15,29h1v1h-1z M16,29h1v1h-1z M17,29h1v1h-1z M21,29h1v1h-1z M27,29h1v1h-1z M30,29h1v1h-1z M31,29h1v1h-1z M4,30h1v1h-1z M6,30h1v1h-1z M7,30h1v1h-1z M8,30h1v1h-1z M10,30h1v1h-1z M14,30h1v1h-1z M16,30h1v1h-1z M18,30h1v1h-1z M19,30h1v1h-1z M22,30h1v1h-1z M23,30h1v1h-1z M24,30h1v1h-1z M25,30h1v1h-1z M31,30h1v1h-1z M32,30h1v1h-1z M4,31h1v1h-1z M10,31h1v1h-1z M12,31h1v1h-1z M17,31h1v1h-1z M18,31h1v1h-1z M19,31h1v1h-1z M20,31h1v1h-1z M21,31h1v1h-1z M22,31h1v1h-1z M25,31h1v1h-1z M26,31h1v1h-1z M27,31h1v1h-1z M29,31h1v1h-1z M31,31h1v1h-1z M32,31h1v1h-1z M4,32h1v1h-1z M5,32h1v1h-1z M6,32h1v1h-1z M7,32h1v1h-1z M8,32h1v1h-1z M9,32h1v1h-1z M10,32h1v1h-1z M15,32h1v1h-1z M16,32h1v1h-1z M17,32h1v1h-1z M18,32h1v1h-1z M20,32h1v1h-1z M21,32h1v1h-1z M24,32h1v1h-1z M25,32h1v1h-1z M28,32h1v1h-1z M29,32h1v1h-1z M30,32h1v1h-1z M31,32h1v1h-1z" fill="#000000"/>
</svg></a><div className="space-y-3 text-center sm:text-left"><p className="text-sm text-text-muted">Escanea el código QR 📱 o haz clic en el botón para escribirme directamente por WhatsApp 🟢.</p><a href="https:/wa.me/qr/364IZDALOTRMP1" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm transition-colors shadow-sm"><span>💬📱🟢</span><span>Abrir WhatsApp Directo</span></a></div></div></div>/

            {/* Nota adicional */}
            <RevealOnScroll delay={0.5}>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="mt-8 p-4 rounded-xl bg-accent/5 border border-accent/20 backdrop-blur-sm"
              >
                <p className="text-xs text-text-muted leading-relaxed">
                  <strong className="text-accent">Respuesta rápida:</strong> Intento responder todos los mensajes en menos de 24 horas.
                  Si es urgente, prefiero LinkedIn o correo..
                </p>
              </motion.div>
            </RevealOnScroll>
          </div>

          {/* COLUMNA DERECHA: Formulario */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="p-6 sm:p-8 rounded-2xl bg-surface/80 border border-border-dark backdrop-blur-sm shadow-card"
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  // Success state
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="py-12 text-center space-y-6"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 0.6 }}
                      className="w-16 h-16 rounded-2xl bg-base border border-accent/40 mx-auto flex items-center justify-center text-accent"
                    >
                      <CheckCircle2 size={32} />
                    </motion.div>

                    <div className="space-y-2">
                      <h3 className="font-sora text-lg sm:text-xl font-semibold text-text-main">
                        ¡Mensaje enviado!
                      </h3>
                      <p className="text-sm text-text-muted max-w-sm mx-auto leading-relaxed">
                        Tu cliente de correo se ha abierto. Si no, puedes escribir directamente a{' '}
                        <strong className="text-accent">isaacipp1709@gmail.com</strong>
                      </p>
                    </div>

                    <MagneticButton>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="px-6 py-2.5 rounded-xl bg-accent hover:bg-accent-hover text-base font-semibold text-white transition-all duration-200"
                      >
                        Enviar otro mensaje
                      </button>
                    </MagneticButton>
                  </motion.div>
                ) : (
                  // Form state
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5"
                  >
                    {/* Name & Email row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FormField
                        id="name"
                        label="Nombre completo"
                        placeholder="Ej. Camila Morales"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          setErrors({ ...errors, name: '' });
                        }}
                        error={errors.name}
                        delay={0.1}
                      />
                      <FormField
                        id="email"
                        label="Correo electrónico"
                        type="email"
                        placeholder="tu-correo@empresa.com"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          setErrors({ ...errors, email: '' });
                        }}
                        error={errors.email}
                        delay={0.15}
                      />
                    </div>

                    {/* Subject */}
                    <FormField
                      id="subject"
                      label="Asunto"
                      placeholder="Ej. Oportunidad laboral / Proyecto de gestión"
                      value={formData.subject}
                      onChange={(e) => {
                        setFormData({ ...formData, subject: e.target.value });
                        setErrors({ ...errors, subject: '' });
                      }}
                      error={errors.subject}
                      delay={0.2}
                    />

                    {/* Message */}
                    <FormField
                      id="message"
                      label="Mensaje"
                      type="textarea"
                      placeholder="Describe la propuesta o los objetivos que buscas alcanzar..."
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        setErrors({ ...errors, message: '' });
                      }}
                      error={errors.message}
                      delay={0.25}
                    />

                    {/* Submit button */}
                    <motion.div
                      initial={!reducedMotion ? { opacity: 0, y: 8 } : {}}
                      whileInView={!reducedMotion ? { opacity: 1, y: 0 } : {}}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.4, delay: 0.3 }}
                      className="pt-2"
                    >
                      <MagneticButton>
                        <button
                          type="submit"
                          disabled={loading}
                          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-base font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <motion.span
                            animate={{ opacity: loading ? 0.6 : 1 }}
                            transition={{ duration: 0.2 }}
                          >
                            {loading ? 'Enviando...' : 'Enviar Mensaje'}
                          </motion.span>
                          <motion.div
                            animate={loading ? { rotate: 360 } : {}}
                            transition={{ duration: 1, repeat: loading ? Infinity : 0 }}
                          >
                            <Send size={16} />
                          </motion.div>
                        </button>
                      </MagneticButton>
                    </motion.div>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
