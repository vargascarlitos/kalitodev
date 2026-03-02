import { Experience, Project, ProjectCategory } from "./types";

export const experiences: Experience[] = [
  {
    id: "edge-mobile",
    period: "Abr 2025 - Presente",
    company: "Edge Mobile Ideas",
    role: "Senior Full-Stack Developer",
    description:
      "Desarrollo full-stack para Tigo Money, implementando soluciones de pagos moviles escalables con arquitectura de microservicios y tecnologias cloud-native.",
    metrics: [
      { value: "Tigo Money", label: "Proyecto principal" },
      { value: "Full-Stack", label: "Flutter + Backend" },
    ],
    tags: ["Flutter", "AWS", "DynamoDB", "Microservicios"],
    mockupScreens: [{
      appName: "Tigo Money",
      gradient: "from-blue-500 to-cyan-400",
      accentColor: "#06b6d4",
      screenImage: "/screenshots/tigo-money.png",
    }],
  },
  {
    id: "banco-basa-senior",
    period: "Jun 2023 - Abr 2025",
    company: "Banco Basa S.A.",
    role: "Senior Flutter Dev & Mobile Tech Leader",
    description:
      "Lider tecnico del equipo mobile, gestionando 8 desarrolladores. Logre 100% de aprobacion en auditorias de PENTESTING y seguridad, implementando Clean Architecture y estandares bancarios.",
    metrics: [
      { value: "8", label: "Desarrolladores" },
      { value: "100%", label: "PENTESTING aprobado" },
    ],
    tags: ["Flutter", "Clean Architecture", "Security", "Team Lead"],
    mockupScreens: [
      {
        appName: "Basa App",
        gradient: "from-violet-600 to-purple-400",
        accentColor: "#a78bfa",
        screenImage: "/screenshots/new-basa-app.jpeg",
      },
      {
        appName: "Basa Empresas",
        gradient: "from-fuchsia-600 to-pink-400",
        accentColor: "#e879f9",
        screenImage: "/screenshots/basa-empresas.jpeg",
      },
    ],
  },
  {
    id: "banco-basa-konecta",
    period: "Mar 2022 - Jun 2023",
    company: "Banco Basa (via KONECTA)",
    role: "Flutter Developer",
    description:
      "Desarrollo de aplicaciones bancarias con enfoque en estabilidad y rendimiento. Reduccion significativa de crashes y mejora continua de la experiencia del usuario.",
    metrics: [
      { value: "-40%", label: "Reduccion de crashes" },
      { value: "Banking", label: "App critica" },
    ],
    tags: ["Flutter", "Firebase", "CI/CD", "Testing"],
    mockupScreens: [{
      appName: "Basa App",
      gradient: "from-indigo-600 to-blue-400",
      accentColor: "#818cf8",
      screenImage: "/screenshots/old-basa-app.jpeg",
    }],
  },
  {
    id: "brosco",
    period: "Mar 2021 - Feb 2022",
    company: "BrosCo S.A.",
    role: "Flutter Web & App Developer",
    description:
      "Desarrollo de aplicaciones web y moviles con Flutter, optimizando tiempos de desarrollo mediante componentes reutilizables y arquitectura modular.",
    metrics: [
      { value: "-50%", label: "Tiempo de desarrollo" },
      { value: "Web + App", label: "Multiplataforma" },
    ],
    tags: ["Flutter Web", "Dart", "REST APIs", "Firebase"],
    mockupScreens: [
      {
        appName: "BrosCo App",
        gradient: "from-orange-500 to-amber-400",
        accentColor: "#f59e0b",
      },
      {
        appName: "Coopeduc 27/7",
        gradient: "from-amber-500 to-yellow-400",
        accentColor: "#eab308",
        screenImage: "/screenshots/coopeduc.png",
      },
      {
        appName: "Coop Luque",
        gradient: "from-red-500 to-orange-400",
        accentColor: "#f97316",
        screenImage: "/screenshots/brosco-luque-app.png",
      },
    ],
  },
  {
    id: "roshka",
    period: "Jun 2020 - Mar 2021",
    company: "ROSHKA S.A.",
    role: "Mobile Developer",
    description:
      "Desarrollo mobile nativo y multiplataforma para apps bancarias, reduciendo duplicacion de codigo mediante arquitectura compartida entre plataformas.",
    metrics: [
      { value: "-50%", label: "Duplicacion de codigo" },
      { value: "3", label: "Plataformas" },
    ],
    tags: ["Flutter", "Kotlin", "Swift", "Native"],
    mockupScreens: [{
      appName: "Cooperativas",
      gradient: "from-emerald-500 to-green-400",
      accentColor: "#34d399",
      screenImage: "/screenshots/loma-plata-app.jpeg",
    }],
  },
];

export const projects: Project[] = [
  {
    id: "tigo-money",
    title: "Tigo Money",
    description:
      "Plataforma de pagos moviles con millones de usuarios, desarrollada con Flutter y servicios cloud de AWS. Arquitectura de microservicios con DynamoDB.",
    tags: ["Flutter", "AWS", "DynamoDB", "Microservicios"],
    category: ["todos", "flutter", "mobile"],
    gradient: "from-blue-600 via-cyan-500 to-teal-400",
  },
  {
    id: "basa-homebanking",
    title: "Banco Basa Home Banking",
    description:
      "App de home banking con arquitectura limpia, seguridad de nivel bancario y aprobacion total en auditorias PENTESTING. Liderazgo de equipo de 8 devs.",
    tags: ["Flutter", "Clean Architecture", "Security"],
    category: ["todos", "flutter", "mobile"],
    gradient: "from-violet-600 via-purple-500 to-fuchsia-400",
  },
  {
    id: "basa-v2",
    title: "App Bancaria Basa v2",
    description:
      "Migracion completa a Flutter 3 con mejoras de rendimiento, nuevo sistema de diseno y optimizacion de la experiencia bancaria movil.",
    tags: ["Flutter 3", "Migration", "Performance"],
    category: ["todos", "flutter", "mobile"],
    gradient: "from-emerald-600 via-green-500 to-lime-400",
  },
  {
    id: "brosco-web",
    title: "BrosCo Financial Web",
    description:
      "Plataforma financiera web desarrollada con Flutter Web, logrando reducir el tiempo de desarrollo en un 50% con componentes reutilizables.",
    tags: ["Flutter Web", "Dart", "Responsive"],
    category: ["todos", "flutter", "web"],
    gradient: "from-orange-600 via-amber-500 to-yellow-400",
  },
  {
    id: "cooperativas",
    title: "Apps Cooperativas",
    description:
      "Suite de aplicaciones moviles para Coop Luque, Coopeduc y Coomecipar. Arquitectura modular compartida entre multiples instituciones financieras.",
    tags: ["Flutter", "Modular Architecture", "Multi-tenant"],
    category: ["todos", "flutter", "mobile"],
    gradient: "from-rose-600 via-pink-500 to-red-400",
  },
  {
    id: "roshka-banking",
    title: "Apps Bancarias ROSHKA",
    description:
      "Desarrollo de apps bancarias nativas y multiplataforma, reduciendo duplicacion de codigo entre iOS, Android y Flutter en un 50%.",
    tags: ["Flutter", "Kotlin", "Swift"],
    category: ["todos", "flutter", "mobile"],
    gradient: "from-indigo-600 via-blue-500 to-sky-400",
  },
];

export const projectCategories: { label: string; value: ProjectCategory }[] = [
  { label: "Todos", value: "todos" },
  { label: "Flutter", value: "flutter" },
  { label: "Mobile", value: "mobile" },
  { label: "Web", value: "web" },
];
