import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  Lock,
  X,
  FileText,
  ExternalLink,
  ChevronDown,
  Sun,
  Moon,
  Globe,
} from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import EXTRA from './i18nExtras';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experiencia', href: '#experience' },
  { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
  { id: 'servicios', label: 'Servicios', href: '#servicios' },
  { id: 'process', label: 'Process', href: '#process' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

const NAV_LABELS = {
  es: { home: 'Inicio', about: 'Sobre mí', skills: 'Habilidades', experience: 'Experiencia', portfolio: 'Portafolio', servicios: 'Servicios', process: 'Proceso', contact: 'Contacto' },
  en: { home: 'Home', about: 'About', skills: 'Skills', experience: 'Experience', portfolio: 'Portfolio', servicios: 'Services', process: 'Process', contact: 'Contact' },
  fr: { home: 'Accueil', about: 'À propos', skills: 'Compétences', experience: 'Expérience', portfolio: 'Portfolio', servicios: 'Services', process: 'Processus', contact: 'Contact' },
  it: { home: 'Home', about: 'Chi sono', skills: 'Competenze', experience: 'Esperienza', portfolio: 'Portfolio', servicios: 'Servizi', process: 'Processo', contact: 'Contatti' },
};

const SECTION_IDS = NAV_ITEMS.map((i) => i.id);

const LANGUAGES = [
  { code: 'es', label: 'ES', name: 'Español' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'fr', label: 'FR', name: 'Français' },
  { code: 'it', label: 'IT', name: 'Italiano' },
];

// WeakMap para guardar los textos originales en español la primera vez que se traduce
const originalTextMap = new WeakMap();

const EXACT_DICTIONARY = {
  en: {
    // Navegación
    'Home': 'Home',
    'About': 'About',
    'Skills': 'Skills',
    'Experiencia': 'Experience',
    'Portfolio': 'Portfolio',
    'Servicios': 'Services',
    'Process': 'Process',
    'Contact': 'Contact',
    '8 Certs': '8 Certs',
    '8 Certificaciones': '8 Certifications',
    'Ver CV Interactivo': 'View Interactive CV',
    'Centro de Estrategia': 'Strategy Center',
    'Cerrar menú': 'Close menu',
    'Abrir menú': 'Open menu',

    // Hero
    'Disponible para proyectos': 'Available for projects',
    'Disponible para nuevos proyectos': 'Available for new projects',
    'Administrador de Empresas': 'Business Administrator',
    'Ingeniero en Administración': 'Business Administration Engineer',
    'Especialista en IA': 'AI Specialist',
    'Desarrollador Full Stack': 'Full Stack Developer',
    'Transformación Digital': 'Digital Transformation',
    'Automatización e Inteligencia Artificial': 'Automation & Artificial Intelligence',
    'Explorar Portafolio': 'Explore Portfolio',
    'Ver Portafolio': 'View Portfolio',
    'Ver Proyectos': 'View Projects',
    'Contáctame': 'Contact Me',
    'Contactar': 'Contact',
    'Descargar CV': 'Download CV',
    'Ver CV': 'View CV',
    'Conoce más': 'Learn more',

    // Quién soy
    'Quién soy': 'Who I Am',
    'Quién Soy': 'Who I Am',
    'Sobre mí': 'About Me',
    'Perfil Profesional': 'Professional Profile',
    'Mi historia': 'My Story',
    'Resumen Ejecutivo': 'Executive Summary',
    'Visión': 'Vision',
    'Misión': 'Mission',
    'Valores': 'Values',
    'Enfoque': 'Approach',

    // Expertises
    'Expertises': 'Expertises',
    'Habilidades': 'Skills',
    'Competencias': 'Competencies',
    'Áreas de Especialización': 'Areas of Expertise',
    'Stack Tecnológico': 'Tech Stack',
    'Herramientas': 'Tools',
    'Tecnologías': 'Technologies',
    'Liderazgo': 'Leadership',
    'Gestión de Proyectos': 'Project Management',
    'Análisis de Datos': 'Data Analysis',
    'Estrategia Digital': 'Digital Strategy',
    'Finanzas': 'Finance',
    'Operaciones': 'Operations',
    'Marketing Digital': 'Digital Marketing',

    // IA Aplicada
    'IA Aplicada': 'Applied AI',
    'Inteligencia Artificial Aplicada': 'Applied Artificial Intelligence',
    'Automatización con IA': 'AI Automation',
    'Agentes de IA': 'AI Agents',
    'Flujos de Trabajo': 'Workflows',
    'Ingeniería de Prompts': 'Prompt Engineering',
    'Modelos de Lenguaje': 'Language Models',
    'Productividad con IA': 'AI Productivity',
    'Soluciones de IA': 'AI Solutions',
    'Integración de IA': 'AI Integration',

    // Experiencia
    'Experiencia Profesional': 'Professional Experience',
    'Trayectoria': 'Career Path',
    'Trayectoria Profesional': 'Professional Background',
    'Historial Laboral': 'Work History',
    'Actualidad': 'Present',
    'Presente': 'Present',
    'Logros principales': 'Key Achievements',
    'Responsabilidades': 'Responsibilities',

    // Selected Work
    'Selected Work': 'Selected Work',
    'Proyectos Destacados': 'Featured Projects',
    'Portafolio': 'Portfolio',
    'Casos de Éxito': 'Case Studies',
    'Ver proyecto': 'View project',
    'Ver Proyecto': 'View Project',
    'Ver demo': 'View demo',
    'Código fuente': 'Source code',
    'Repositorio': 'Repository',
    'Detalles': 'Details',
    'Todos': 'All',
    'Todos los proyectos': 'All projects',
    'Tecnologías utilizadas': 'Technologies used',

    // ¿En qué te puedo ayudar?
    '¿En qué te puedo ayudar?': 'How Can I Help You?',
    '¿En Qué Te Puedo Ayudar?': 'How Can I Help You?',
    'Soluciones': 'Solutions',
    'Consultoría': 'Consulting',
    'Desarrollo Web': 'Web Development',
    'Automatización de Procesos': 'Process Automation',
    'Implementación de IA': 'AI Implementation',
    'Análisis Financiero': 'Financial Analysis',
    'Solicitar cotización': 'Request a quote',
    'Agendar reunión': 'Schedule a meeting',

    // Logros y Métricas
    'Logros y Métricas': 'Achievements & Metrics',
    'Logros': 'Achievements',
    'Métricas': 'Metrics',
    'Impacto': 'Impact',
    'Resultados': 'Results',
    'Números': 'Numbers',
    'Años de experiencia': 'Years of experience',
    'Proyectos completados': 'Completed projects',
    'Clientes satisfechos': 'Satisfied clients',
    'Horas ahorradas': 'Hours saved',
    'Eficiencia': 'Efficiency',
    'Crecimiento': 'Growth',

    // Metodología
    'Metodología': 'Methodology',
    'Proceso': 'Process',
    'Proceso de Trabajo': 'Work Process',
    'Cómo trabajo': 'How I Work',
    'Diagnóstico': 'Diagnosis',
    'Estrategia': 'Strategy',
    'Implementación': 'Implementation',
    'Optimización': 'Optimization',
    'Descubrimiento': 'Discovery',
    'Diseño': 'Design',
    'Desarrollo': 'Development',
    'Lanzamiento': 'Launch',
    'Soporte': 'Support',

    // Certificaciones
    'Certificaciones': 'Certifications',
    'Certificados': 'Certificates',
    'Formación': 'Education & Training',
    'Educación': 'Education',
    'Credenciales': 'Credentials',
    'Ver credencial': 'View credential',
    'Emitido por': 'Issued by',
    'Año': 'Year',

    // Idiomas
    'Idiomas': 'Languages',
    'Lenguajes': 'Languages',
    'Español': 'Spanish',
    'Inglés': 'English',
    'Francés': 'French',
    'Italiano': 'Italian',
    'Nativo': 'Native',
    'Avanzado': 'Advanced',
    'Intermedio': 'Intermediate',
    'Básico': 'Basic',
    'Fluido': 'Fluent',

    // Fuera del Trabajo
    'Fuera del Trabajo': 'Outside of Work',
    'Fuera del trabajo': 'Outside of Work',
    'Intereses': 'Interests',
    'Hobbies': 'Hobbies',
    'Pasatiempos': 'Hobbies',
    'Tiempo libre': 'Free Time',
    'Lectura': 'Reading',
    'Tecnología': 'Technology',
    'Deporte': 'Sports',
    'Música': 'Music',
    'Viajes': 'Travel',
    'Fotografía': 'Photography',

    // Recomendaciones
    'Recomendaciones': 'Recommendations',
    'Testimonios': 'Testimonials',
    'Lo que dicen': 'What People Say',
    'Referencias': 'References',
    'Clientes y Colegas': 'Clients & Colleagues',

    // Contacto
    'Contacto': 'Contact',
    'Hablemos': "Let's Talk",
    'Envíame un mensaje': 'Send me a message',
    'Nombre': 'Name',
    'Correo electrónico': 'Email',
    'Asunto': 'Subject',
    'Mensaje': 'Message',
    'Enviar mensaje': 'Send message',
    'Enviar Mensaje': 'Send Message',
    'Enviando...': 'Sending...',
    'Mensaje enviado': 'Message sent',
    'Ubicación': 'Location',
    'Teléfono': 'Phone',
    'Redes Sociales': 'Social Media',
    'Disponible': 'Available',
    'Trabajemos juntos': "Let's work together",
    'Todos los derechos reservados': 'All rights reserved',
  },
  fr: {
    // Navegación
    'Home': 'Accueil',
    'About': 'À propos',
    'Skills': 'Compétences',
    'Experiencia': 'Expérience',
    'Portfolio': 'Portfolio',
    'Servicios': 'Services',
    'Process': 'Processus',
    'Contact': 'Contact',
    '8 Certs': '8 Certifs',
    '8 Certificaciones': '8 Certifications',
    'Ver CV Interactivo': 'Voir le CV Interactif',
    'Centro de Estrategia': 'Centre de Stratégie',
    'Cerrar menú': 'Fermer le menu',
    'Abrir menú': 'Ouvrir le menu',

    // Hero
    'Disponible para proyectos': 'Disponible pour des projets',
    'Disponible para nuevos proyectos': 'Disponible pour de nouveaux projets',
    'Administrador de Empresas': 'Administrateur des Entreprises',
    'Ingeniero en Administración': 'Ingénieur en Administration',
    'Especialista en IA': 'Spécialiste en IA',
    'Desarrollador Full Stack': 'Développeur Full Stack',
    'Transformación Digital': 'Transformation Numérique',
    'Automatización e Inteligencia Artificial': 'Automatisation et Intelligence Artificielle',
    'Explorar Portafolio': 'Explorer le Portfolio',
    'Ver Portafolio': 'Voir le Portfolio',
    'Ver Proyectos': 'Voir les Projets',
    'Contáctame': 'Contactez-moi',
    'Contactar': 'Contacter',
    'Descargar CV': 'Télécharger le CV',
    'Ver CV': 'Voir le CV',
    'Conoce más': 'En savoir plus',

    // Quién soy
    'Quién soy': 'Qui je suis',
    'Quién Soy': 'Qui je suis',
    'Sobre mí': 'À propos de moi',
    'Perfil Profesional': 'Profil Professionnel',
    'Mi historia': 'Mon histoire',
    'Resumen Ejecutivo': 'Résumé Exécutif',
    'Visión': 'Vision',
    'Misión': 'Mission',
    'Valores': 'Valeurs',
    'Enfoque': 'Approche',

    // Expertises
    'Expertises': 'Expertises',
    'Habilidades': 'Compétences',
    'Competencias': 'Compétences',
    'Áreas de Especialización': "Domaines d'Expertise",
    'Stack Tecnológico': 'Stack Technologique',
    'Herramientas': 'Outils',
    'Tecnologías': 'Technologies',
    'Liderazgo': 'Leadership',
    'Gestión de Proyectos': 'Gestion de Projets',
    'Análisis de Datos': 'Analyse de Données',
    'Estrategia Digital': 'Stratégie Digitale',
    'Finanzas': 'Finances',
    'Operaciones': 'Opérations',
    'Marketing Digital': 'Marketing Digital',

    // IA Aplicada
    'IA Aplicada': 'IA Appliquée',
    'Inteligencia Artificial Aplicada': 'Intelligence Artificielle Appliquée',
    'Automatización con IA': 'Automatisation par IA',
    'Agentes de IA': "Agents d'IA",
    'Flujos de Trabajo': 'Flux de Travail',
    'Ingeniería de Prompts': 'Ingénierie de Prompts',
    'Modelos de Lenguaje': 'Modèles de Langage',
    'Productividad con IA': 'Productivité avec l’IA',
    'Soluciones de IA': "Solutions d'IA",
    'Integración de IA': "Intégration de l'IA",

    // Experiencia
    'Experiencia Profesional': 'Expérience Professionnelle',
    'Trayectoria': 'Parcours',
    'Trayectoria Profesional': 'Parcours Professionnel',
    'Historial Laboral': 'Expérience Professionnelle',
    'Actualidad': 'Présent',
    'Presente': 'Présent',
    'Logros principales': 'Réalisations clés',
    'Responsabilidades': 'Responsabilités',

    // Selected Work
    'Selected Work': 'Projets Sélectionnés',
    'Proyectos Destacados': 'Projets Phares',
    'Portafolio': 'Portfolio',
    'Casos de Éxito': 'Études de Cas',
    'Ver proyecto': 'Voir le projet',
    'Ver Proyecto': 'Voir le Projet',
    'Ver demo': 'Voir la démo',
    'Código fuente': 'Code source',
    'Repositorio': 'Dépôt',
    'Detalles': 'Détails',
    'Todos': 'Tous',
    'Todos los proyectos': 'Tous les projets',
    'Tecnologías utilizadas': 'Technologies utilisées',

    // ¿En qué te puedo ayudar?
    '¿En qué te puedo ayudar?': 'Comment puis-je vous aider ?',
    '¿En Qué Te Puedo Ayudar?': 'Comment Puis-Je Vous Aider ?',
    'Soluciones': 'Solutions',
    'Consultoría': 'Conseil',
    'Desarrollo Web': 'Développement Web',
    'Automatización de Procesos': 'Automatisation des Processus',
    'Implementación de IA': "Implémentation de l'IA",
    'Análisis Financiero': 'Analyse Financière',
    'Solicitar cotización': 'Demander un devis',
    'Agendar reunión': 'Planifier un rendez-vous',

    // Logros y Métricas
    'Logros y Métricas': 'Réalisations et Métriques',
    'Logros': 'Réalisations',
    'Métricas': 'Métriques',
    'Impacto': 'Impact',
    'Resultados': 'Résultats',
    'Números': 'Chiffres',
    'Años de experiencia': "Années d'expérience",
    'Proyectos completados': 'Projets réalisés',
    'Clientes satisfechos': 'Clients satisfaits',
    'Horas ahorradas': 'Heures économisées',
    'Eficiencia': 'Efficacité',
    'Crecimiento': 'Croissance',

    // Metodología
    'Metodología': 'Méthodologie',
    'Proceso': 'Processus',
    'Proceso de Trabajo': 'Processus de Travail',
    'Cómo trabajo': 'Ma façon de travailler',
    'Diagnóstico': 'Diagnostic',
    'Estrategia': 'Stratégie',
    'Implementación': 'Implémentation',
    'Optimización': 'Optimisation',
    'Descubrimiento': 'Découverte',
    'Diseño': 'Design',
    'Desarrollo': 'Développement',
    'Lanzamiento': 'Lancement',
    'Soporte': 'Support',

    // Certificaciones
    'Certificaciones': 'Certifications',
    'Certificados': 'Certificats',
    'Formación': 'Formation',
    'Educación': 'Éducation',
    'Credenciales': 'Accréditations',
    'Ver credencial': 'Voir le certificat',
    'Emitido por': 'Délivré par',
    'Año': 'Année',

    // Idiomas
    'Idiomas': 'Langues',
    'Lenguajes': 'Langues',
    'Español': 'Espagnol',
    'Inglés': 'Anglais',
    'Francés': 'Français',
    'Italiano': 'Italien',
    'Nativo': 'Langue maternelle',
    'Avanzado': 'Avancé',
    'Intermedio': 'Intermédiaire',
    'Básico': 'Élémentaire',
    'Fluido': 'Courant',

    // Fuera del Trabajo
    'Fuera del Trabajo': 'Hors du Travail',
    'Fuera del trabajo': 'Hors du Travail',
    'Intereses': 'Intérêts',
    'Hobbies': 'Loisirs',
    'Pasatiempos': 'Passe-temps',
    'Tiempo libre': 'Temps libre',
    'Lectura': 'Lecture',
    'Tecnología': 'Technologie',
    'Deporte': 'Sport',
    'Música': 'Musique',
    'Viajes': 'Voyages',
    'Fotografía': 'Photographie',

    // Recomendaciones
    'Recomendaciones': 'Recommandations',
    'Testimonios': 'Témoignages',
    'Lo que dicen': 'Ce qu’ils disent',
    'Referencias': 'Références',
    'Clientes y Colegas': 'Clients et Collègues',

    // Contacto
    'Contacto': 'Contact',
    'Hablemos': 'Parlons-en',
    'Envíame un mensaje': 'Envoyez-moi un message',
    'Nombre': 'Nom',
    'Correo electrónico': 'E-mail',
    'Asunto': 'Sujet',
    'Mensaje': 'Message',
    'Enviar mensaje': 'Envoyer le message',
    'Enviar Mensaje': 'Envoyer le Message',
    'Enviando...': 'Envoi en cours...',
    'Mensaje enviado': 'Message envoyé',
    'Ubicación': 'Localisation',
    'Teléfono': 'Téléphone',
    'Redes Sociales': 'Réseaux Sociaux',
    'Disponible': 'Disponible',
    'Trabajemos juntos': 'Travaillons ensemble',
    'Todos los derechos reservados': 'Tous droits réservés',
  },
  it: {
    // Navegación
    'Home': 'Home',
    'About': 'Chi sono',
    'Skills': 'Competenze',
    'Experiencia': 'Esperienza',
    'Portfolio': 'Portfolio',
    'Servicios': 'Servizi',
    'Process': 'Processo',
    'Contact': 'Contatti',
    '8 Certs': '8 Certif.',
    '8 Certificaciones': '8 Certificazioni',
    'Ver CV Interactivo': 'Vedi CV Interattivo',
    'Centro de Estrategia': 'Centro Strategico',
    'Cerrar menú': 'Chiudi menu',
    'Abrir menú': 'Apri menu',

    // Hero
    'Disponible para proyectos': 'Disponibile per progetti',
    'Disponible para nuevos proyectos': 'Disponibile per nuovi progetti',
    'Administrador de Empresas': 'Amministratore Aziendale',
    'Ingeniero en Administración': 'Ingegnere Gestionale',
    'Especialista en IA': 'Specialista in IA',
    'Desarrollador Full Stack': 'Sviluppatore Full Stack',
    'Transformación Digital': 'Trasformazione Digitale',
    'Automatización e Inteligencia Artificial': 'Automazione e Intelligenza Artificiale',
    'Explorar Portafolio': 'Esplora Portfolio',
    'Ver Portafolio': 'Vedi Portfolio',
    'Ver Proyectos': 'Vedi Progetti',
    'Contáctame': 'Contattami',
    'Contactar': 'Contatta',
    'Descargar CV': 'Scarica CV',
    'Ver CV': 'Vedi CV',
    'Conoce más': 'Scopri di più',

    // Quién soy
    'Quién soy': 'Chi Sono',
    'Quién Soy': 'Chi Sono',
    'Sobre mí': 'Su di me',
    'Perfil Profesional': 'Profilo Professionale',
    'Mi historia': 'La mia storia',
    'Resumen Ejecutivo': 'Riepilogo Esecutivo',
    'Visión': 'Visione',
    'Misión': 'Missione',
    'Valores': 'Valori',
    'Enfoque': 'Approccio',

    // Expertises
    'Expertises': 'Competenze Chiave',
    'Habilidades': 'Competenze',
    'Competencias': 'Competenze',
    'Áreas de Especialización': 'Aree di Specializzazione',
    'Stack Tecnológico': 'Stack Tecnologico',
    'Herramientas': 'Strumenti',
    'Tecnologías': 'Tecnologie',
    'Liderazgo': 'Leadership',
    'Gestión de Proyectos': 'Gestione Progetti',
    'Análisis de Datos': 'Analisi dei Dati',
    'Estrategia Digital': 'Strategia Digitale',
    'Finanzas': 'Finanza',
    'Operaciones': 'Operazioni',
    'Marketing Digital': 'Marketing Digitale',

    // IA Aplicada
    'IA Aplicada': 'IA Applicata',
    'Inteligencia Artificial Aplicada': 'Intelligenza Artificiale Applicata',
    'Automatización con IA': 'Automazione con IA',
    'Agentes de IA': 'Agenti IA',
    'Flujos de Trabajo': 'Flussi di Lavoro',
    'Ingeniería de Prompts': 'Prompt Engineering',
    'Modelos de Lenguaje': 'Modelli Linguistici',
    'Productividad con IA': 'Produttività con IA',
    'Soluciones de IA': 'Soluzioni IA',
    'Integración de IA': 'Integrazione IA',

    // Experiencia
    'Experiencia Profesional': 'Esperienza Professionale',
    'Trayectoria': 'Percorso',
    'Trayectoria Profesional': 'Percorso Professionale',
    'Historial Laboral': 'Esperienze Lavorative',
    'Actualidad': 'Attuale',
    'Presente': 'Presente',
    'Logros principales': 'Risultati principali',
    'Responsabilidades': 'Responsabilità',

    // Selected Work
    'Selected Work': 'Lavori Selezionati',
    'Proyectos Destacados': 'Progetti in Evidenza',
    'Portafolio': 'Portfolio',
    'Casos de Éxito': 'Casi di Successo',
    'Ver proyecto': 'Vedi progetto',
    'Ver Proyecto': 'Vedi Progetto',
    'Ver demo': 'Vedi demo',
    'Código fuente': 'Codice sorgente',
    'Repositorio': 'Repository',
    'Detalles': 'Dettagli',
    'Todos': 'Tutti',
    'Todos los proyectos': 'Tutti i progetti',
    'Tecnologías utilizadas': 'Tecnologie utilizzate',

    // ¿En qué te puedo ayudar?
    '¿En qué te puedo ayudar?': 'Come posso aiutarti?',
    '¿En Qué Te Puedo Ayudar?': 'Come Posso Aiutarti?',
    'Soluciones': 'Soluzioni',
    'Consultoría': 'Consulenza',
    'Desarrollo Web': 'Sviluppo Web',
    'Automatización de Procesos': 'Automazione dei Processi',
    'Implementación de IA': 'Implementazione IA',
    'Análisis Financiero': 'Analisi Finanziaria',
    'Solicitar cotización': 'Richiedi preventivo',
    'Agendar reunión': 'Prenota un incontro',

    // Logros y Métricas
    'Logros y Métricas': 'Risultati e Metriche',
    'Logros': 'Risultati',
    'Métricas': 'Metriche',
    'Impacto': 'Impatto',
    'Resultados': 'Risultati',
    'Números': 'Numeri',
    'Años de experiencia': 'Anni di esperienza',
    'Proyectos completados': 'Progetti completati',
    'Clientes satisfechos': 'Clienti soddisfatti',
    'Horas ahorradas': 'Ore risparmiate',
    'Eficiencia': 'Efficienza',
    'Crecimiento': 'Crescita',

    // Metodología
    'Metodología': 'Metodologia',
    'Proceso': 'Processo',
    'Proceso de Trabajo': 'Processo di Lavoro',
    'Cómo trabajo': 'Come lavoro',
    'Diagnóstico': 'Diagnosi',
    'Estrategia': 'Strategia',
    'Implementación': 'Implementazione',
    'Optimización': 'Ottimizzazione',
    'Descubrimiento': 'Scoperta',
    'Diseño': 'Design',
    'Desarrollo': 'Sviluppo',
    'Lanzamiento': 'Lancio',
    'Soporte': 'Supporto',

    // Certificaciones
    'Certificaciones': 'Certificazioni',
    'Certificados': 'Certificati',
    'Formación': 'Formazione',
    'Educación': 'Istruzione',
    'Credenciales': 'Credenziali',
    'Ver credencial': 'Vedi credenziale',
    'Emitido por': 'Rilasciato da',
    'Año': 'Anno',

    // Idiomas
    'Idiomas': 'Lingue',
    'Lenguajes': 'Lingue',
    'Español': 'Spagnolo',
    'Inglés': 'Inglese',
    'Francés': 'Francese',
    'Italiano': 'Italiano',
    'Nativo': 'Madrelingua',
    'Avanzado': 'Avanzato',
    'Intermedio': 'Intermedio',
    'Básico': 'Base',
    'Fluido': 'Fluente',

    // Fuera del Trabajo
    'Fuera del Trabajo': 'Fuori dal Lavoro',
    'Fuera del trabajo': 'Fuori dal Lavoro',
    'Intereses': 'Interessi',
    'Hobbies': 'Hobby',
    'Pasatiempos': 'Passatempi',
    'Tiempo libre': 'Tempo libero',
    'Lectura': 'Lettura',
    'Tecnología': 'Tecnologia',
    'Deporte': 'Sport',
    'Música': 'Musica',
    'Viajes': 'Viaggi',
    'Fotografía': 'Fotografia',

    // Recomendaciones
    'Recomendaciones': 'Raccomandazioni',
    'Testimonios': 'Testimonianze',
    'Lo que dicen': 'Cosa dicono',
    'Referencias': 'Referenze',
    'Clientes y Colegas': 'Clienti e Colleghi',

    // Contacto
    'Contacto': 'Contatti',
    'Hablemos': 'Parliamone',
    'Envíame un mensaje': 'Inviami un messaggio',
    'Nombre': 'Nome',
    'Correo electrónico': 'Email',
    'Asunto': 'Oggetto',
    'Mensaje': 'Messaggio',
    'Enviar mensaje': 'Invia messaggio',
    'Enviar Mensaje': 'Invia Messaggio',
    'Enviando...': 'Invio in corso...',
    'Mensaje enviado': 'Messaggio inviato',
    'Ubicación': 'Posizione',
    'Teléfono': 'Telefono',
    'Redes Sociales': 'Social Media',
    'Disponible': 'Disponibile',
    'Trabajemos juntos': 'Lavoriamo insieme',
    'Todos los derechos reservados': 'Tutti i diritti riservati',
  },
};

// Fusiona traducciones adicionales (bloque de Experiencia y textos nuevos)
Object.keys(EXTRA).forEach((lang) => Object.assign(EXACT_DICTIONARY[lang], EXTRA[lang]));

// Fragmentos y palabras clave para traducción parcial de párrafos y textos dinámicos
const FRAGMENT_RULES = {
  en: [
    ['procesos administrativos', 'administrative processes'],
    ['que funcionan', 'that work'],
    ['administración de empresas', 'business administration'],
    ['ingeniería en administración de empresas', 'business administration engineering'],
    ['construyo', 'I build'],
    ['administrativos', 'administrative'],
    ['años de experiencia', 'years of experience'],
    ['inteligencia artificial', 'artificial intelligence'],
    ['transformación digital', 'digital transformation'],
    ['gestión de proyectos', 'project management'],
    ['análisis de datos', 'data analysis'],
    ['toma de decisiones', 'decision making'],
    ['optimización de procesos', 'process optimization'],
    ['automatización de procesos', 'process automation'],
    ['desarrollo web', 'web development'],
    ['experiencia de usuario', 'user experience'],
    ['en tiempo real', 'in real time'],
    ['todos los derechos reservados', 'all rights reserved'],
    ['actualidad', 'present'],
    ['proyectos', 'projects'],
    ['proyecto', 'project'],
    ['empresas', 'companies'],
    ['empresa', 'company'],
    ['negocios', 'business'],
    ['negocio', 'business'],
    ['soluciones', 'solutions'],
    ['solución', 'solution'],
    ['herramientas', 'tools'],
    ['herramienta', 'tool'],
    ['estrategia', 'strategy'],
    ['estrategias', 'strategies'],
    ['procesos', 'processes'],
    ['proceso', 'process'],
    ['resultados', 'results'],
    ['resultado', 'result'],
    ['clientes', 'clients'],
    ['cliente', 'client'],
    ['equipos', 'teams'],
    ['equipo', 'team'],
    ['liderazgo', 'leadership'],
    ['innovación', 'innovation'],
    ['tecnología', 'technology'],
    ['tecnologías', 'technologies'],
    ['productividad', 'productivity'],
    ['eficiencia', 'efficiency'],
    ['crecimiento', 'growth'],
    ['rendimiento', 'performance'],
    ['integración', 'integration'],
    ['implementación', 'implementation'],
    ['desarrollo', 'development'],
    ['diseño', 'design'],
    ['gestión', 'management'],
    ['consultoría', 'consulting'],
    ['servicios', 'services'],
    ['servicio', 'service'],
    ['plataforma', 'platform'],
    ['aplicaciones', 'applications'],
    ['aplicación', 'application'],
    ['sistemas', 'systems'],
    ['sistema', 'system'],
    ['datos', 'data'],
    ['enero', 'January'],
    ['febrero', 'February'],
    ['marzo', 'March'],
    ['abril', 'April'],
    ['mayo', 'May'],
    ['junio', 'June'],
    ['julio', 'July'],
    ['agosto', 'August'],
    ['septiembre', 'September'],
    ['octubre', 'October'],
    ['noviembre', 'November'],
    ['diciembre', 'December'],
    ['ver más', 'see more'],
    ['leer más', 'read more'],
  ],
  fr: [
      ['procesos administrativos', 'des processus administratifs'],
      ['administración de empresas', 'gestion des entreprises'],
      ['que funcionan', 'qui fonctionnent'],
      ['construyo', 'je construis'],
      ['administrativos', 'administratifs'],
      ['años de experiencia', "années d'expérience"],
    ['inteligencia artificial', 'intelligence artificielle'],
    ['transformación digital', 'transformation numérique'],
    ['gestión de proyectos', 'gestion de projets'],
    ['análisis de datos', 'analyse de données'],
    ['toma de decisiones', 'prise de décision'],
    ['optimización de procesos', 'optimisation des processus'],
    ['automatización de procesos', 'automatisation des processus'],
    ['desarrollo web', 'développement web'],
    ['experiencia de usuario', 'expérience utilisateur'],
    ['en tiempo real', 'en temps réel'],
    ['todos los derechos reservados', 'tous droits réservés'],
    ['actualidad', 'présent'],
    ['proyectos', 'projets'],
    ['proyecto', 'projet'],
    ['empresas', 'entreprises'],
    ['empresa', 'entreprise'],
    ['negocios', 'affaires'],
    ['negocio', 'entreprise'],
    ['soluciones', 'solutions'],
    ['solución', 'solution'],
    ['herramientas', 'outils'],
    ['herramienta', 'outil'],
    ['estrategia', 'stratégie'],
    ['estrategias', 'stratégies'],
    ['procesos', 'processus'],
    ['proceso', 'processus'],
    ['resultados', 'résultats'],
    ['resultado', 'résultat'],
    ['clientes', 'clients'],
    ['cliente', 'client'],
    ['equipos', 'équipes'],
    ['equipo', 'équipe'],
    ['liderazgo', 'leadership'],
    ['innovación', 'innovation'],
    ['tecnología', 'technologie'],
    ['tecnologías', 'technologies'],
    ['productividad', 'productivité'],
    ['eficiencia', 'efficacité'],
    ['crecimiento', 'croissance'],
    ['rendimiento', 'performance'],
    ['integración', 'intégration'],
    ['implementación', 'implémentation'],
    ['desarrollo', 'développement'],
    ['diseño', 'design'],
    ['gestión', 'gestion'],
    ['consultoría', 'conseil'],
    ['servicios', 'services'],
    ['servicio', 'service'],
    ['plataforma', 'plateforme'],
    ['aplicaciones', 'applications'],
    ['aplicación', 'application'],
    ['sistemas', 'systèmes'],
    ['sistema', 'système'],
    ['datos', 'données'],
    ['enero', 'Janvier'],
    ['febrero', 'Février'],
    ['marzo', 'Mars'],
    ['abril', 'Avril'],
    ['mayo', 'Mai'],
    ['junio', 'Juin'],
    ['julio', 'Juillet'],
    ['agosto', 'Août'],
    ['septiembre', 'Septembre'],
    ['octubre', 'Octobre'],
    ['noviembre', 'Novembre'],
    ['diciembre', 'Décembre'],
    ['ver más', 'voir plus'],
    ['leer más', 'lire la suite'],
  ],
  it: [
    ['procesos administrativos', 'processi amministrativi'],
    ['administración de empresas', 'amministrazione delle imprese'],
    ['que funcionan', 'che funzionano'],
    ['construyo', 'costruisco'],
    ['administrativos', 'amministrativi'],
    ['años de experiencia', 'anni di esperienza'],
    ['inteligencia artificial', 'intelligenza artificiale'],
    ['transformación digital', 'trasformazione digitale'],
    ['gestión de proyectos', 'gestione progetti'],
    ['análisis de datos', 'analisi dei dati'],
    ['toma de decisiones', 'processo decisionale'],
    ['optimización de procesos', 'ottimizzazione dei processi'],
    ['automatización de procesos', 'automazione dei processi'],
    ['desarrollo web', 'sviluppo web'],
    ['experiencia de usuario', 'esperienza utente'],
    ['en tiempo real', 'in tempo reale'],
    ['todos los derechos reservados', 'tutti i diritti riservati'],
    ['actualidad', 'attuale'],
    ['proyectos', 'progetti'],
    ['proyecto', 'progetto'],
    ['empresas', 'aziende'],
    ['empresa', 'azienda'],
    ['negocios', 'business'],
    ['negocio', 'business'],
    ['soluciones', 'soluzioni'],
    ['solución', 'soluzione'],
    ['herramientas', 'strumenti'],
    ['herramienta', 'strumento'],
    ['estrategia', 'strategia'],
    ['estrategias', 'strategie'],
    ['procesos', 'processi'],
    ['proceso', 'processo'],
    ['resultados', 'risultati'],
    ['resultado', 'risultato'],
    ['clientes', 'clienti'],
    ['cliente', 'cliente'],
    ['equipos', 'team'],
    ['equipo', 'team'],
    ['liderazgo', 'leadership'],
    ['innovación', 'innovazione'],
    ['tecnología', 'tecnologia'],
    ['tecnologías', 'tecnologie'],
    ['productividad', 'produttività'],
    ['eficiencia', 'efficienza'],
    ['crecimiento', 'crescita'],
    ['rendimiento', 'prestazioni'],
    ['integración', 'integrazione'],
    ['implementación', 'implementazione'],
    ['desarrollo', 'sviluppo'],
    ['diseño', 'design'],
    ['gestión', 'gestione'],
    ['consultoría', 'consulenza'],
    ['servicios', 'servizi'],
    ['servicio', 'servizio'],
    ['plataforma', 'piattaforma'],
    ['aplicaciones', 'applicazioni'],
    ['aplicación', 'applicazione'],
    ['sistemas', 'sistemi'],
    ['sistema', 'sistema'],
    ['datos', 'dati'],
    ['enero', 'Gennaio'],
    ['febrero', 'Febbraio'],
    ['marzo', 'Marzo'],
    ['abril', 'Aprile'],
    ['mayo', 'Maggio'],
    ['junio', 'Giugno'],
    ['julio', 'Luglio'],
    ['agosto', 'Agosto'],
    ['septiembre', 'Settembre'],
    ['octubre', 'Ottobre'],
    ['noviembre', 'Novembre'],
    ['diciembre', 'Dicembre'],
    ['ver más', 'vedi altro'],
    ['leer más', 'leggi di più'],
  ],
};

// Mapa precomputado en minúsculas para búsqueda rápida
const LOWERCASE_DICTIONARY = Object.fromEntries(
  Object.entries(EXACT_DICTIONARY).map(([langCode, entries]) => [
    langCode,
    Object.fromEntries(
      Object.entries(entries).map(([k, v]) => [k.toLowerCase(), v])
    ),
  ])
);

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function translateTextValue(originalText, targetLang) {
  if (targetLang === 'es') return originalText;
  const match = originalText.match(/^(\s*)([\s\S]*?)(\s*)$/);
  if (!match) return originalText;
  const [, leading, core, trailing] = match;
  if (!core) return originalText;

  const exactMap = EXACT_DICTIONARY[targetLang];
  if (exactMap && exactMap[core]) {
    return `${leading}${exactMap[core]}${trailing}`;
  }

  const lowerMap = LOWERCASE_DICTIONARY[targetLang];
  const lowerCore = core.toLowerCase();
  if (lowerMap && lowerMap[lowerCore]) {
    return `${leading}${lowerMap[lowerCore]}${trailing}`;
  }

  const rules = FRAGMENT_RULES[targetLang];
  if (!rules) return originalText;

  let translated = core;
  for (const [src, dst] of rules) {
    const regex = new RegExp(`(?<![\\p{L}\\p{N}])${escapeRegExp(src)}(?![\\p{L}\\p{N}])`, 'giu');
    translated = translated.replace(regex, (matched) => {
      if (matched[0] && matched[0] === matched[0].toUpperCase() && matched[0] !== matched[0].toLowerCase()) {
        return dst.charAt(0).toUpperCase() + dst.slice(1);
      }
      return dst;
    });
  }

  return `${leading}${translated}${trailing}`;
}

function shouldSkipNode(node) {
  const parent = node.parentElement;
  if (!parent) return true;
  if (parent.closest('script, style, code, pre, noscript, svg, [data-no-translate="true"]')) {
    return true;
  }
  return false;
}

function translateRoot(rootNode, targetLang) {
  if (!rootNode || typeof document === 'undefined') return;
  const walker = document.createTreeWalker(
    rootNode,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) {
          return NodeFilter.FILTER_REJECT;
        }
        if (shouldSkipNode(node)) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      },
    }
  );

  const nodes = [];
  let current = walker.nextNode();
  while (current) {
    nodes.push(current);
    current = walker.nextNode();
  }

  for (const textNode of nodes) {
    if (!originalTextMap.has(textNode)) {
      originalTextMap.set(textNode, textNode.nodeValue);
    }
    const original = originalTextMap.get(textNode);
    const nextValue =
      targetLang === 'es'
        ? original
        : translateTextValue(original, targetLang);

    if (textNode.nodeValue !== nextValue) {
      textNode.nodeValue = nextValue;
    }
  }
}

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark';
    }
    return false;
  });
  const [lang, setLang] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('lang');
      if (saved && ['es', 'en', 'fr', 'it'].includes(saved)) {
        return saved;
      }
    }
    return 'es';
  });

  const reducedMotion = useReducedMotion();
  const navRef = useRef(null);
  const langMenuRef = useRef(null);
  const isTranslatingRef = useRef(false);

  // Sincroniza tema claro Beige por defecto o dark si fue guardado
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    if (typeof document !== 'undefined' && document.body) {
      // Fondo del body con color explícito para que el cambio se vea siempre
      document.body.style.backgroundColor = isDark ? '#181512' : '#F5EFE6';
      document.body.style.color = isDark ? '#F5EFE6' : '#1C1917';
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      localStorage.setItem('theme', next ? 'dark' : 'light');
      return next;
    });
  };

  // Aplica traducción sobre todo document.body y observa nuevos elementos
  const applyTranslation = useCallback((targetLang) => {
    if (typeof document === 'undefined' || !document.body) return;
    isTranslatingRef.current = true;
    try {
      translateRoot(document.body, targetLang);
    } finally {
      isTranslatingRef.current = false;
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('lang', lang);
    applyTranslation(lang);

    if (typeof MutationObserver === 'undefined' || !document.body) return;

    const observer = new MutationObserver((mutations) => {
      if (isTranslatingRef.current || lang === 'es') return;
      isTranslatingRef.current = true;
      try {
        for (const mutation of mutations) {
          for (const added of mutation.addedNodes) {
            if (added.nodeType === Node.ELEMENT_NODE) {
              translateRoot(added, lang);
            } else if (added.nodeType === Node.TEXT_NODE && added.nodeValue?.trim() && !shouldSkipNode(added)) {
              if (!originalTextMap.has(added)) {
                originalTextMap.set(added, added.nodeValue);
              }
              const nextVal = translateTextValue(originalTextMap.get(added), lang);
              if (added.nodeValue !== nextVal) {
                added.nodeValue = nextVal;
              }
            }
          }
        }
      } finally {
        isTranslatingRef.current = false;
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, [lang, applyTranslation]);

  // Cierra el menú de idiomas al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      // Detecta si hay scroll
      setScrolled(window.scrollY > 20);

      // Detecta sección activa
      const scrollPosition = window.scrollY + 200;
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(SECTION_IDS[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cierra el menú mobile al hacer click en un link
  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const handleSelectLanguage = (code) => {
    setLang(code);
    setLangMenuOpen(false);
  };

  const currentLangObj = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  return (
    <header
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    >
      {/* Backdrop blur container */}
      <motion.div
        className={`absolute inset-0 backdrop-blur-md transition-all duration-300 ${
          scrolled
            ? 'bg-app/80 border-b border-border-dark/60 shadow-xl shadow-black/40'
            : 'bg-transparent border-b border-transparent'
        }`}
        initial={false}
        animate={{
          opacity: scrolled ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Content */}
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <motion.a
          href="#home"
          className="flex items-center gap-2.5 text-text-main hover:text-white transition-colors group relative z-10"
          whileHover={!reducedMotion ? { scale: 1.02 } : {}}
          whileTap={!reducedMotion ? { scale: 0.98 } : {}}
        >
          {/* Logo box con glow on hover */}
          <motion.div
            className="w-8 h-8 rounded-lg bg-surface border border-border-dark flex items-center justify-center font-sora font-bold text-xs text-accent group-hover:border-accent/50 transition-colors relative"
            whileHover={!reducedMotion ? { scale: 1.08 } : {}}
          >
            {/* Glow effect on hover */}
            <motion.div
              className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-accent/20 blur-md"
              aria-hidden="true"
            />
            <span className="relative z-10" data-no-translate="true">IP</span>
          </motion.div>

          {/* Logo text */}
          <div className="hidden sm:block">
            <motion.div
              className="font-sora font-semibold text-sm text-text-main leading-tight"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              data-no-translate="true"
            >
              Isaac Pastén
            </motion.div>
            <motion.div
              className="font-mono text-[10px] text-text-muted leading-none"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15, duration: 0.4 }}
            >
              Admin · IA · Dev
            </motion.div>
          </div>
        </motion.a>

        {/* Desktop Nav */}
        <nav
          className="hidden xl:flex items-center gap-1 relative z-10"
          aria-label="Navegación principal"
        >
          {NAV_ITEMS.map((item, idx) => {
            const isActive = activeSection === item.id;
            return (
              <motion.div
                key={item.id}
                initial={!reducedMotion ? { opacity: 0, y: -8 } : {}}
                animate={!reducedMotion ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: idx * 0.05, duration: 0.3 }}
              >
                <a
                  href={item.href}
                  className={`relative px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'text-text-main' : 'text-text-muted hover:text-text-main'
                  }`}
                >
                  {/* Active indicator background */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-0 rounded-lg bg-surface border border-border-dark"
                      transition={{
                        type: 'spring',
                        bounce: 0.2,
                        duration: 0.5,
                      }}
                    />
                  )}

                  {/* Text content */}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {NAV_LABELS[lang]?.[item.id] || item.label}

                    {/* Animated dot under active */}
                    {isActive && !reducedMotion && (
                      <motion.span
                        className="w-1.5 h-1.5 rounded-full bg-accent"
                        layoutId="nav-dot"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        transition={{
                          type: 'spring',
                          bounce: 0.4,
                          duration: 0.4,
                        }}
                      />
                    )}
                  </span>
                </a>
              </motion.div>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2 relative z-10">
          {/* Certificaciones pill */}
          <motion.a
            href="#certifications"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-semibold hover:bg-gold/20 hover:border-gold/50 transition-all duration-200 group"
            whileHover={!reducedMotion ? { scale: 1.05 } : {}}
            whileTap={!reducedMotion ? { scale: 0.95 } : {}}
          >
            <motion.span
              className="w-2 h-2 rounded-full bg-gold"
              animate={!reducedMotion ? { scale: [1, 1.2, 1] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            />
            8 Certs
          </motion.a>

          {/* CV link */}
          <motion.a
            href="/cv"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-surface border border-border-dark text-text-muted hover:text-text-main hover:border-accent/40 text-xs font-medium transition-all duration-200 group"
            whileHover={!reducedMotion ? { scale: 1.05, y: -2 } : {}}
            whileTap={!reducedMotion ? { scale: 0.95 } : {}}
          >
            <FileText size={12} className="group-hover:text-accent transition-colors" />
            CV
          </motion.a>

          {/* Finance Nexus link */}
          <motion.a
            href="/finance-nexus"
            className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-accent/10 border border-accent/30 text-accent text-xs font-semibold hover:bg-accent/20 hover:border-accent/60 transition-all duration-200 group"
            whileHover={!reducedMotion ? { scale: 1.05, y: -2 } : {}}
            whileTap={!reducedMotion ? { scale: 0.95 } : {}}
          >
            Finance Nexus
            <ExternalLink
              size={10}
              className="group-hover:rotate-12 transition-transform"
            />
          </motion.a>

          {/* Centro de Estrategia link */}
          <motion.a
            href="/centro-estrategia"
            className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-accent/10 border border-accent/30 text-accent text-xs font-semibold hover:bg-accent/20 hover:border-accent/60 transition-all duration-200 group"
            whileHover={!reducedMotion ? { scale: 1.05, y: -2 } : {}}
            whileTap={!reducedMotion ? { scale: 0.95 } : {}}
          >
            Centro de Estrategia
            <ExternalLink
              size={10}
              className="group-hover:rotate-12 transition-transform"
            />
          </motion.a>

          {/* Dante link */}
          <motion.a
            href="/dante"
            className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/30 text-violet-custom text-xs font-semibold hover:bg-purple-500/20 hover:border-purple-500/60 transition-all duration-200 group"
            whileHover={!reducedMotion ? { scale: 1.05, y: -2 } : {}}
            whileTap={!reducedMotion ? { scale: 0.95 } : {}}
          >
            Dante
            <ExternalLink
              size={10}
              className="group-hover:rotate-12 transition-transform"
            />
          </motion.a>

          {/* Selector de idioma */}
          <div className="relative" ref={langMenuRef} data-no-translate="true">
            <motion.button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-label="Seleccionar idioma"
              aria-expanded={langMenuOpen}
              className="h-9 px-2.5 flex items-center gap-1.5 rounded-lg bg-surface border border-border-dark text-text-muted hover:text-text-main hover:border-accent/40 text-xs font-semibold transition-all duration-200"
              whileHover={!reducedMotion ? { scale: 1.05 } : {}}
              whileTap={!reducedMotion ? { scale: 0.95 } : {}}
            >
              <Globe size={14} className="text-accent" />
              <span>{currentLangObj.label}</span>
              <ChevronDown
                size={12}
                className={`transition-transform duration-200 ${langMenuOpen ? 'rotate-180' : ''}`}
              />
            </motion.button>

            <AnimatePresence>
              {langMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.96 }}
                  transition={{ duration: reducedMotion ? 0 : 0.15 }}
                  className="absolute right-0 mt-2 w-36 rounded-xl bg-surface border border-border-dark shadow-xl py-1.5 z-50"
                  role="menu"
                  aria-label="Idiomas disponibles"
                >
                  {LANGUAGES.map((item) => {
                    const active = item.code === lang;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        role="menuitem"
                        onClick={() => handleSelectLanguage(item.code)}
                        className={`w-full px-3 py-2 text-left text-xs flex items-center justify-between transition-colors ${
                          active
                            ? 'bg-accent/15 text-accent font-semibold'
                            : 'text-text-muted hover:text-text-main hover:bg-app/60'
                        }`}
                      >
                        <span>{item.name}</span>
                        <span className="font-mono text-[10px] opacity-80">{NAV_LABELS[lang]?.[item.id] || item.label}</span>
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Botón Modo Claro / Oscuro */}
          <motion.button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            title={isDark ? 'Modo Claro' : 'Modo Oscuro'}
            className="w-9 h-9 flex items-center justify-center rounded-lg bg-surface border border-border-dark text-text-muted hover:text-text-main hover:border-accent/40 transition-all duration-200"
            whileHover={!reducedMotion ? { scale: 1.05 } : {}}
            whileTap={!reducedMotion ? { scale: 0.95 } : {}}
            data-no-translate="true"
          >
            {isDark ? <Sun size={15} className="text-gold" /> : <Moon size={15} />}
          </motion.button>

          {/* Mobile menu toggle */}
          <motion.button
            className="xl:hidden w-9 h-9 flex items-center justify-center rounded-lg bg-surface border border-border-dark text-text-muted hover:text-text-main transition-colors relative z-20"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
            whileHover={!reducedMotion ? { scale: 1.05 } : {}}
            whileTap={!reducedMotion ? { scale: 0.95 } : {}}
          >
            <motion.div
              animate={mobileMenuOpen ? { rotate: 90 } : { rotate: 0 }}
              transition={{ duration: 0.3 }}
            >
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </motion.div>
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2, ease: 'easeInOut' }}
            className="xl:hidden fixed left-0 right-0 top-[68px] z-40 overflow-y-auto bg-app border-t border-border-dark pb-10"
            style={{ height: 'calc(100vh - 68px)' }}
          >
            <nav
              className="max-w-6xl mx-auto px-4 py-5 space-y-4"
              aria-label="Menú móvil"
            >
              <div>
                <p className="px-2 text-[10px] font-mono uppercase tracking-[0.2em] text-text-muted">
                  Navegación
                </p>
                <div className="mt-2 space-y-1">
                  {NAV_ITEMS.map((item, idx) => {
                    const active = activeSection === item.id;
                    return (
                      <motion.a
                        key={item.id}
                        href={item.href}
                        onClick={handleNavClick}
                        className={`btn-3d flex items-center justify-between px-4 py-3 rounded-full text-sm font-medium transition-all duration-200 ${
                          active
                            ? 'bg-surface text-text-main border border-border-dark shadow-sm'
                            : 'bg-surface/40 text-text-muted border border-border-dark/60 hover:text-text-main hover:bg-surface hover:border-border-dark'
                        }`}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        transition={{ delay: idx * 0.03, duration: 0.22 }}
                        whileHover={!reducedMotion ? { x: 4 } : {}}
                      >
                        <span>{NAV_LABELS[lang]?.[item.id] || item.label}</span>
                        {active && (
                          <motion.span
                            className="w-1.5 h-1.5 rounded-full bg-accent"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', bounce: 0.4 }}
                          />
                        )}
                      </motion.a>
                    );
                  })}
                </div>
              </div>

              <div className="h-px bg-border-dark" aria-hidden="true" />

              <div>
                <p className="px-2 text-[10px] font-mono uppercase tracking-[0.2em] text-text-muted">
                  Accesos directos
                </p>
                <div className="mt-2 grid gap-1.5">
                  <motion.a
                    href="/dante"
                    onClick={handleNavClick}
                    className="btn-3d flex items-center justify-between px-4 py-3 rounded-full bg-violet-custom/10 border border-violet-custom/30 text-violet-custom text-sm font-semibold hover:bg-violet-custom/20"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                  >
                    Dante AI Core / La Casa de Dante
                    <ExternalLink size={14} aria-hidden="true" />
                  </motion.a>
                  <motion.a
                    href="/centro-estrategia"
                    onClick={handleNavClick}
                    className="btn-3d flex items-center justify-between px-4 py-3 rounded-full bg-accent/10 border border-accent/30 text-accent text-sm font-semibold hover:bg-accent/20"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <span className="flex items-center gap-2">
                      <Lock size={14} aria-hidden="true" />
                      Centro de Estrategia
                    </span>
                    <Lock size={14} aria-hidden="true" />
                  </motion.a>
                  <motion.a
                    href="/finance-nexus"
                    onClick={handleNavClick}
                    className="btn-3d flex items-center justify-between px-4 py-3 rounded-full bg-accent/10 border border-accent/30 text-accent text-sm font-semibold hover:bg-accent/20"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                  >
                    Finance Nexus
                    <ExternalLink size={14} aria-hidden="true" />
                  </motion.a>
                </div>
              </div>

              <div className="h-px bg-border-dark" aria-hidden="true" />

              <div>
                <p className="px-2 text-[10px] font-mono uppercase tracking-[0.2em] text-text-muted">
                  Documentos
                </p>
                <div className="mt-2 grid gap-1.5">
                  <motion.a
                    href="#certifications"
                    onClick={handleNavClick}
                    className="btn-3d flex items-center justify-between px-4 py-3 rounded-full bg-gold/10 border border-gold/30 text-gold text-sm font-semibold hover:bg-gold/20"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    8 Certificaciones
                    <motion.span
                      className="w-2 h-2 rounded-full bg-gold"
                      animate={!reducedMotion ? { scale: [1, 1.2, 1] } : {}}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </motion.a>
                  <motion.a
                    href="/cv"
                    onClick={handleNavClick}
                    className="btn-3d flex items-center gap-2 px-4 py-3 rounded-full bg-surface border border-border-dark text-text-main text-sm font-semibold hover:border-accent/40"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45 }}
                  >
                    <FileText size={14} aria-hidden="true" />
                    Ver CV Interactivo
                  </motion.a>
                </div>
              </div>

              <div className="h-px bg-border-dark" aria-hidden="true" />

              <div>
                <p className="px-2 text-[10px] font-mono uppercase tracking-[0.2em] text-text-muted">
                  Idioma
                </p>
                <div className="mt-2 grid grid-cols-4 gap-2">
                  {LANGUAGES.map((item) => {
                    const activeLang = item.code === lang;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => handleSelectLanguage(item.code)}
                        aria-label={`Idioma: ${item.name}`}
                        className={`btn-3d px-2 py-2.5 rounded-full text-xs font-semibold border transition-colors ${
                          activeLang
                            ? 'bg-accent/15 border-accent/50 text-accent'
                            : 'bg-surface border-border-dark text-text-muted hover:text-text-main'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
