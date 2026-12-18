export const site = {
  name: "Leonardo Malini Coradini",
  shortName: "Leonardo Coradini",
  url: "https://leonardocoradini.vercel.app",
  email: "leomalini61@gmail.com",
  whatsappNumber: "5527988830747",
  linkedin: "https://www.linkedin.com/in/leonardo-malini-coradini/",
  github: "https://github.com/leomalini",
  careerStart: new Date(2023, 4, 1),
} as const;

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsappNumber}${
    text ? `?text=${encodeURIComponent(text)}` : ""
  }`;

export const sections = [
  { id: "about", key: "nav_about" },
  { id: "services", key: "nav_services" },
  { id: "projects", key: "nav_projects" },
  { id: "experience", key: "nav_experience" },
  { id: "contact", key: "nav_contact" },
] as const;
