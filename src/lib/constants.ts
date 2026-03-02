export const SECTION_IDS = {
  hero: "hero",
  experience: "experiencia",
  projects: "proyectos",
  gallery: "trabajos",
  contact: "contacto",
} as const;

export const NAV_LINKS = [
  { label: "Sobre mi", href: `#${SECTION_IDS.hero}` },
  { label: "Experiencia", href: `#${SECTION_IDS.experience}` },
  { label: "Proyectos", href: `#${SECTION_IDS.projects}` },
  { label: "Contacto", href: `#${SECTION_IDS.contact}` },
];

export const SOCIAL_LINKS = {
  linkedin: "https://linkedin.com/in/kalitodev",
  github: "https://github.com/kalitodev",
  email: "mailto:carlos.vr56@gmail.com",
};

export const PERSONAL = {
  name: "Carlos Vicente Vargas Ramirez",
  alias: "kalitodev",
  title: "Senior Flutter Developer & Mobile Technical Leader",
  email: "carlos.vr56@gmail.com",
  phone: "+595 984498387",
  location: "Paraguay",
  yearsExperience: "+7",
  university: "Lic. Ciencias de la Computacion - UNA (2015-2020)",
};
