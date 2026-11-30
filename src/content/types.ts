export type ProjectVisual =
  | "xbridge"
  | "devtools"
  | "codeassist"
  | "thot"
  | "bibliotheke";

export interface Project {
  id: string;
  name: string;
  kind: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  repo?: string;
  visual: ProjectVisual;
}

export interface Job {
  company: string;
  role: string;
  period: string;
  points: string[];
  stack: string[];
}

export interface Stat {
  value: string;
  label: string;
}

export interface Content {
  meta: { title: string; description: string };
  nav: {
    work: string;
    experience: string;
    about: string;
    contact: string;
    resume: string;
    switchLocale: string;
  };
  hero: {
    status: string;
    role: string;
    lead: string;
    ctaWork: string;
    ctaContact: string;
    scroll: string;
    location: string;
  };
  work: {
    eyebrow: string;
    title: string;
    intro: string;
    code: string;
    private: string;
    projects: Project[];
  };
  experience: {
    eyebrow: string;
    title: string;
    stats: Stat[];
    jobs: Job[];
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    stackTitle: string;
    stack: { label: string; items: string }[];
    educationTitle: string;
    education: { title: string; detail: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    name: string;
    email: string;
    message: string;
    send: string;
    sending: string;
    success: string;
    error: string;
  };
  footer: { built: string; top: string };
}

export const PROFILE = {
  name: "Renato F. Ordonho",
  email: "renatoordonho@gmail.com",
  github: "https://github.com/Renato-FO",
  linkedin: "https://www.linkedin.com/in/renato-ordonho/",
  resume: "/CV/curriculo-renato-ordonho.pdf",
};
