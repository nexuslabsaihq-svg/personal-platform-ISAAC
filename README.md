# Portafolio Profesional — Isaac Patricio Pastén Díaz

> Portafolio profesional de Isaac Patricio Pastén Díaz — Estudiante de Ingeniería en Administración de Empresas (INACAP).

[![Desplegado en Vercel](https://img.shields.io/badge/Vercel-Deploy%20Activo-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://personal-platform-isaac.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-Repo%20Oficial-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/nexuslabsaihq-svg/personal-platform-ISAAC)

---

## 🚀 Stack Tecnológico

- **Framework:** [React 18](https://react.dev/)
- **Enrutador:** [React Router 7](https://reactrouter.com/)
- **Bundler & Tooling:** [Vite 5](https://vitejs.dev/)
- **Estilos:** [Tailwind CSS 3](https://tailwindcss.com/)
- **Animaciones:** [Framer Motion](https://www.framer.com/motion/)
- **3D / Escenas:** [three](https://threejs.org/) + `@react-three/fiber` + `@react-three/drei`
- **Iconografía:** [Lucide React](https://lucide.dev/)
- **Despliegue & CI/CD:** [Vercel](https://vercel.com/)

---

## 🎨 Sistema de Diseño

La interfaz usa tokens semánticos en CSS (`src/index.css`) y Tailwind los consume como colores. Hay dos temas: **claro beige** (por defecto) y **oscuro**, alternables desde la barra lateral y persistidos en `localStorage`.

| Token | Claro | Oscuro |
|---|---|---|
| Fondo base | `#F5EFE6` | `#181512` |
| Superficie / cards | `#FAF7F2` | `#231E19` |
| Fondo alterno | `#E9DFD0` | `#181512` |
| Texto principal | `#1C1917` | `#F5EFE6` |
| Texto secundario | `#57534E` | `#C7B9A5` |
| Bordes | `#DDD2C2` | `#3D332A` |
| Acento | `#6B9BFF` | `#6B9BFF` |
| Oro (logros/cifras) | `#E5C158` | `#E5C158` |
| Violeta | `#9B7FFF` | `#9B7FFF` |
| Verde (éxito) | `#4ADE80` | `#4ADE80` |

**Tipografía:** Sora (títulos), Inter (cuerpo), JetBrains Mono (badges, monogramas y etiquetas técnicas).

**Regla de accesibilidad:** texto mínimo legible (no por debajo de 12 px), contraste verificado en ambos temas y sin desbordamiento horizontal a 390 px de ancho.

---

## 📁 Estructura del Proyecto

```
personal-platform-ISAAC/
├── public/
│   ├── images/profile.jpg       # Foto real de perfil
│   ├── favicon.svg
│   ├── og-image.jpg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Navegación fija, scroll spy, idioma y tema
│   │   ├── Hero.jsx             # Hero con escena 3D y tarjetas flotantes
│   │   ├── About.jsx            # Perfil, credenciales y formación
│   │   ├── Experience.jsx       # Experiencia principal, breves y honorarios
│   │   ├── Numbers.jsx          # Métricas verificadas
│   │   ├── HobbiesLanguages.jsx # Idiomas e intereses
│   │   ├── Certifications.jsx   # Credenciales
│   │   ├── Portfolio.jsx        # Proyectos seleccionados
│   │   ├── Process.jsx          # Proceso de trabajo
│   │   ├── Services.jsx         # Servicios
│   │   ├── Testimonials.jsx     # Testimonios
│   │   ├── Contact.jsx          # Contacto directo
│   │   ├── Footer.jsx           # Pie de página
│   │   ├── AnimatedStat.jsx     # Contador animado reutilizable
│   │   ├── i18nExtras.js        # Traducciones adicionales ES/EN/FR/IT
│   │   └── animations/ effects/ hero/ transitions/ ui/
│   ├── pages/
│   │   ├── CVPage.jsx                 # CV descargable/legible
│   │   ├── FinanceNexusPage.jsx       # Proyecto Finance Nexus
│   │   └── CentroEstrategiaPage.jsx   # Proyecto Centro de Estrategia
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── docs/
│   ├── ai/                      # Continuidad para agentes de IA
│   └── finance-nexus/           # Documentación técnica de Finance Nexus
├── BITACORA-PROYECTO.md
├── AGENTS.md
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── vercel.json
├── .gitignore
└── README.md
```

### Rutas

- `/` — portafolio principal
- `/cv` — CV
- `/finance-nexus` — caso de estudio Finance Nexus
- `/centro-estrategia` — caso de estudio Centro de Estrategia

---

## 🌐 Idiomas y tema

- **Idiomas:** Español (predeterminado), English, Français, Italiano. El traductor aplica sobre el DOM con un diccionario exacto y reglas de fragmento; los textos nuevos se declaran en `src/components/i18nExtras.js`.
- **Tema:** claro/oscuro con persistencia. El componente `Navbar` sincroniza la clase `dark` en `<html>` y los colores del `body`.
- **Preferencias:** se respeta `prefers-reduced-motion` y se evita animar en dispositivos sin movimiento.

---

## 🛠️ Instalación y Uso Local

```bash
# 1. Clonar el repositorio
git clone https://github.com/nexuslabsaihq-svg/personal-platform-ISAAC.git
cd personal-platform-ISAAC

# 2. Instalar dependencias
npm install

# 3. Iniciar entorno de desarrollo
npm run dev

# 4. Compilar para producción
npm run build
```

Despliegue: conectar el repositorio en Vercel (build `npm run build`, output `dist`). El archivo `vercel.json` fija cabeceras de seguridad y redirecciones.

---

## 📄 Bitácora y Continuidad

- Registro de la sesión del 8 de septiembre de 2026: [BITACORA-PROYECTO.md](./BITACORA-PROYECTO.md).
- Instrucciones para GitHub Copilot, Claude y otros agentes: [AGENTS.md](./AGENTS.md).
- Antes de modificar el proyecto, leer el espacio de continuidad ([docs/ai/README.md](./docs/ai/README.md)), la última entrada de la [bitácora operativa](./docs/ai/WORKLOG.md) y el [protocolo de sesión](./docs/ai/SESSION-PROTOCOL.md).

---

## ✅ Contenido y Datos

El contenido se basa en información verificada por el titular (formación, asignaturas, credenciales, proyectos y experiencia). No se inventan métricas, empleadores, fechas ni logros. Los datos que cambian con el tiempo (asignaturas, promedios, credenciales) se actualizan en una sola fuente por sección y se replican a las demás lenguas y al CV.