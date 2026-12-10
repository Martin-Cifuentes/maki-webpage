export interface NavItem {
  label: string;
  href: string;
}

export interface AppDownloadConfig {
  name: string;
  tagline: string;
  description: string;
  version: string;
  os: string;
  fileSize: string;
  downloadUrl: string;
  buttonLabel: string;
}

export interface SiteConfig {
  brandName: string;
  title: string;
  description: string;
  hero: {
    badge: string;
    heading: string;
    headingHighlight: string;
    subtitle: string;
    ctaLabel: string;
    ctaHref: string;
  };
  navigation: NavItem[];
  featuredApp: AppDownloadConfig;
}

export const siteConfig: SiteConfig = {
  brandName: "Studio",
  title: "Studio — Creatividad Digital & Software",
  description:
    "Espacio minimalista de proyectos creativos, software, música, animación, literatura y juegos.",
  hero: {
    badge: "Bienvenido al estudio",
    heading: "Creando mundos,",
    headingHighlight: "herramientas e historias.",
    subtitle:
      "Un espacio independiente dedicado al desarrollo de software minimalista y futuros proyectos de música, animación, literatura y juegos.",
    ctaLabel: "Ir a descargas",
    ctaHref: "#downloads",
  },
  navigation: [
    { label: "Home", href: "#home" },
    { label: "Downloads", href: "#downloads" },
  ],
  featuredApp: {
    name: "Life Manager",
    tagline: "Aplicación de escritorio",
    description:
      "Organiza tus proyectos, rutinas diarias y objetivos personales en una interfaz rápida, privada y libre de distracciones.",
    version: "v1.0.0",
    os: "Windows / macOS",
    fileSize: "~48 MB",
    // Reemplaza "#" con tu URL pública de Cloudflare R2, por ejemplo:
    // downloadUrl: "https://pub-xxxxxxxxxxxxxxxx.r2.dev/LifeManager-Setup-1.0.0.exe",
    downloadUrl: "#",
    buttonLabel: "Descargar aplicación",
  },
};
