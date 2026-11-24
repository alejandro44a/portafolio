// Single source of truth for portfolio content (migrated from v1: github.com/alejandro44a/portafolio)

export const profile = {
  name: 'Alejandro Abrego',
  role: 'Ingeniero de Software',
  school: 'UANL — FIME',
  semester: '7mo semestre',
  location: 'García, Nuevo León, MX',
  timezone: 'America/Monterrey',
  coords: ['25°48′55″ N', '100°35′00″ W'],
  email: 'alejandrogo563@gmail.com',
  phone: '8116046881',
  github: 'https://github.com/alejandro44a',
};

export const links = {
  // Gmail web compose, addressed to me
  gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`,
  // 52 = Mexico country code
  whatsapp: `https://wa.me/52${profile.phone}?text=${encodeURIComponent('Hola Alejandro, vi tu portafolio y me gustaría contactarte.')}`,
};

export type Project = {
  title: string;
  kind: string;
  summary: string;
  description: string;
  tech: string[];
  images: string[];
  scene?: 'mcp'; // illustrated cover instead of screenshots
  features: string[];
};

export const projects: Project[] = [
  {
    title: 'MCP para CRM',
    kind: 'IA · Integración',
    summary: 'Servidor MCP que conecta a Claude con un CRM corporativo.',
    description:
      'Desarrollé un servidor MCP (Model Context Protocol) en Python que permite a Claude consultar y operar un CRM corporativo en lenguaje natural: clientes, oportunidades, cotizaciones, actividades y reportes. Las escrituras muestran primero una vista previa, piden confirmación y después verifican que el cambio se guardó. Lo construí con apoyo de IA (Claude Code); el diseño, las reglas de datos, las pruebas y la operación estuvieron a mi cargo. La ilustración no muestra datos reales.',
    tech: ['Python', 'MCP', 'FastMCP', 'API REST', 'OAuth2', 'Claude Code'],
    images: [],
    scene: 'mcp',
    features: ['Consultas al CRM en lenguaje natural', 'Reportes con filtros y exportación', 'Escritura con vista previa, confirmación y verificación', 'Bloqueo de campos sensibles por listas blancas', 'Pruebas de regresión por cada falla encontrada'],
  },
  {
    title: 'Traductor LSM',
    kind: 'IA · Visión',
    summary: 'Interpretación de Lengua de Señas Mexicana en tiempo real.',
    description:
      'Aplicación de comunicación inclusiva que traduce la Lengua de Señas Mexicana (LSM) a texto y voz. Conectada a una Raspberry Pi con cámara para captura de gestos, con planes de funcionar directamente con la cámara del móvil.',
    tech: ['Python', 'OpenCV', 'Raspberry Pi', 'Android', 'Machine Learning'],
    images: ['project-translator.jpg', '5.jpg'],
    features: ['Reconocimiento de señas en tiempo real', 'Traducción a texto y voz', 'Modo traductor y modo aprendizaje', 'Historial de traducciones', 'Conexión con Raspberry Pi y cámara'],
  },
  {
    title: 'Gestor de Gastos',
    kind: 'Móvil · Fintech',
    summary: 'Finanzas personales multiplataforma con gráficas interactivas.',
    description:
      'App completa para gestión de finanzas personales con Flutter y Firebase, para Android e iOS. Registra ingresos y gastos, visualiza tendencias semanales y mensuales, categoriza movimientos y analiza el presupuesto.',
    tech: ['Flutter', 'Firebase', 'Android', 'iOS'],
    images: ['project-expenses.jpg', 'expenses-1.jpg', 'expenses-2.jpg', 'expenses-3.jpg', 'expenses-4.jpg'],
    features: ['Dashboard con saldo y estadísticas', 'Tendencias semanales y mensuales', 'Categorías con gráfico circular', 'Registro de ingresos y egresos', 'Balance ingresos vs gastos'],
  },
  {
    title: 'FIME Asteroid',
    kind: 'Juego · Arcade',
    summary: 'Arcade inspirado en Asteroids con temática FIME-UANL.',
    description:
      'Juego arcade inspirado en el clásico Asteroids con elementos visuales de la Facultad de Ingeniería Mecánica y Eléctrica (FIME). Sistema de puntuación, power-ups y controles táctiles optimizados.',
    tech: ['Kotlin', 'KorGE', 'Android'],
    images: ['project-asteroid.jpg', '2.jpg'],
    features: ['High scores', 'Power-ups durante el juego', 'Controles táctiles', 'Gráficos retro arcade', 'Interfaz inspirada en FIME'],
  },
];

// Most recent first
export const experience = [
  { company: 'CTR Scientific', role: 'Administración de CRM (becario)', period: '2026 — 2027', points: ['Administración del CRM: altas, bajas y permisos de usuarios', 'Resolución de tickets y dudas de los usuarios', 'Reportes, documentación y capacitación', 'Automatización e integración de IA con el CRM'] },
  { company: 'Banorte', role: 'Operaciones Bancarias', period: '2024 — 2025', points: ['Sistemas para gestión de operaciones bancarias', 'Atención y orientación a clientes', 'Metas de servicio en equipo'] },
  { company: 'Amazon', role: 'Control de Inventarios', period: '2021 — 2022', points: ['Control y verificación de inventarios', 'Clasificación de paquetes', 'Coordinación para tiempos de entrega'] },
];

export const skills = [
  { title: 'Lenguajes', items: ['Java', 'Kotlin', 'Dart', 'TypeScript', 'JavaScript', 'Python', 'C', 'C++', 'C#'] },
  { title: 'Frameworks & Tools', items: ['React', 'Flutter', 'Firebase', 'KorGE', 'Git', 'OpenCV'] },
  { title: 'IA & Automatización', items: ['Claude Code', 'Codex', 'Antigravity', 'n8n', 'Servidores MCP', 'Integración de APIs', 'Automatización con IA', 'Diseño de prompts', 'Skills y agentes'] },
  { title: 'CRM & Soporte', items: ['SugarCRM', 'Gestión de usuarios', 'Tickets y soporte', 'Reportes', 'Capacitación'] },
  { title: 'Datos', items: ['SQL', 'Modelado de tablas', 'Power BI', 'Excel'] },
  { title: 'Humanas', items: ['Trabajo en equipo', 'Comunicación', 'Adaptabilidad', 'Resolución de problemas'] },
];

export const education = [
  { school: 'Universidad Autónoma de Nuevo León', degree: 'Ingeniería en Software', period: '2022 — 2027', status: 'En curso' },
  { school: 'CECyTE García 1', degree: 'Técnico en Sistemas Informáticos', period: '2018 — 2021', status: 'Completado' },
];

export const stack = ['React', 'TypeScript', 'Flutter', 'Kotlin', 'Python', 'Firebase', 'OpenCV', 'Three.js', 'SQL', 'Java'];
