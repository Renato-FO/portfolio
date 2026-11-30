import { Content } from "./types";

const enUS: Content = {
  meta: {
    title: "Renato F. Ordonho — Fullstack Developer",
    description:
      "Fullstack developer with 5+ years in React, TypeScript, Vue.js, Node.js and SAPUI5. Projects, experience and contact.",
  },
  nav: {
    work: "Work",
    experience: "Experience",
    about: "About",
    contact: "Contact",
    resume: "Resume",
    switchLocale: "PT",
  },
  hero: {
    status: "Open to remote international opportunities",
    role: "Fullstack Developer",
    lead: "I build fast, well-structured web applications with React, TypeScript, Vue.js and Node.js — and tools that make other developers more productive.",
    ctaWork: "See my work",
    ctaContact: "Get in touch",
    scroll: "Scroll",
    location: "Campina Grande, Brazil",
  },
  work: {
    eyebrow: "Selected",
    title: "Side projects",
    intro:
      "From desktop to browser, picked because they solve real problems I ran into.",
    code: "Code",
    private: "Private repository",
    projects: [
      {
        id: "xbridge",
        name: "XBridge",
        kind: "Desktop app · Windows",
        tagline: "PlayStation in hand. Xbox in game.",
        description:
          "Turns a PlayStation-style controller into a virtual Xbox 360 controller for XInput games. Ships a live tester, custom mappings and raw HID capture, with protocol support built from real device captures.",
        highlights: [
          "Electron + TypeScript with a native C#/.NET 8 bridge",
          "Virtual output through ViGEmBus, physical pad hidden with HidHide",
          "Installer and portable build, no .NET runtime needed by users",
        ],
        stack: ["Electron", "TypeScript", "C# / .NET", "HID"],
        repo: "https://github.com/Renato-FO/xbridge",
        visual: "xbridge",
      },
      {
        id: "ui5-devtools",
        name: "UI5 DevTools",
        kind: "Chrome extension · MV3",
        tagline: "The missing DevTools for SAPUI5 and Fiori.",
        description:
          "A fully client-side extension for inspecting SAPUI5 apps: captures and decodes OData traffic, replays and diffs calls, mocks responses and live-edits controls and models — features the official inspector lacks.",
        highlights: [
          "Replay, diff and local mocks for OData requests, including $batch",
          "Control tree with element picker and live binding edits",
          "Export calls as cURL or fetch(), redacting sensitive headers",
        ],
        stack: ["Vue 3", "Vite", "Tailwind CSS", "Vitest"],
        repo: "https://github.com/Renato-FO/ui5-devtools",
        visual: "devtools",
      },
      {
        id: "ui5-code-assist",
        name: "SAPUI5 Code Assist",
        kind: "VS Code / Cursor extension",
        tagline: "Autocomplete that speaks SAPUI5.",
        description:
          "Autocomplete and hover docs for SAPUI5 XML views, fragments and JavaScript, powered by a local metadata index — fast and fully offline.",
        highlights: [
          "Namespace-aware tag and attribute suggestions in XML",
          "Completes chains like this.getView().byId(\"…\").",
          "Auto-detects SAPUI5 projects to stay out of unrelated files",
        ],
        stack: ["TypeScript", "VS Code API", "SAPUI5"],
        repo: "https://github.com/Renato-FO/UI5CodeAssist",
        visual: "codeassist",
      },
      {
        id: "thot",
        name: "Thot",
        kind: "Desktop app · Local AI",
        tagline: "Meetings transcribed, without leaving your machine.",
        description:
          "A meeting assistant that records and transcribes calls in real time, telling your voice apart from other participants and recognizing speakers in future meetings. Everything runs locally on the GPU.",
        highlights: [
          "Whisper large-v3-turbo with live preview and a full-context final pass",
          "Speaker identification with enrolled voices",
          "Export and re-import transcripts as TXT for manual fixes",
        ],
        stack: ["Python", "Whisper", "CUDA", "uv"],
        visual: "thot",
      },
      {
        id: "bibliotheke",
        name: "Bibliotheke",
        kind: "Web application",
        tagline: "Library management with course-aware recommendations.",
        description:
          "A complete library system for schools: catalog, loans, reservations, bulk import and an assistant that recommends books per course.",
        highlights: [
          "Django + React monolith with sessions, CSRF and a single deploy",
          "TF-IDF recommendations combined with per-semester loan history",
          "Transactional CSV/XLSX import with streamed progress (NDJSON)",
        ],
        stack: ["Django", "PostgreSQL", "React", "Vite"],
        repo: "https://github.com/Renato-FO/bibliotheke",
        visual: "bibliotheke",
      },
    ],
  },
  experience: {
    eyebrow: "Experience",
    title: "Where I've worked",
    stats: [
      { value: "5+", label: "years of experience" },
      { value: "20+", label: "SAP Fiori apps shipped" },
      { value: "−60%", label: "legacy code removed" },
      { value: "65→98", label: "Google PageSpeed score" },
    ],
    jobs: [
      {
        company: "cHReative",
        role: "Frontend Software Engineer (SAP Fiori / SAPUI5)",
        period: "2022 — present",
        points: [
          "20+ SAP Fiori apps for HR systems used by companies with 5,000–10,000+ employees.",
          "~30% faster frontend through client-side caching and fewer API calls.",
          "Refactoring that removed ~60% of legacy code, plus GitLab CI pipelines shipping 30+ deploys a week.",
        ],
        stack: ["SAPUI5", "SAP Fiori", "TypeScript", "GitLab CI", "SAP BTP", "CAP", "CDS"],
      },
      {
        company: "Você Azul",
        role: "Software Engineer (Frontend / Full-Stack)",
        period: "2023 — 2025",
        points: [
          "Debt management platform built with React, Vue.js and Node.js.",
          "Automated financial workflows, cutting ~70% of manual operations work.",
          "WhatsApp, SMS and email notifications, saving ~$150/month in API costs.",
        ],
        stack: ["React", "Vue.js", "Node.js", "PostgreSQL"],
      },
      {
        company: "Jornio_",
        role: "Software Engineer (Frontend / Web Platforms)",
        period: "2022",
        points: [
          "AI-powered features with GPT-3 and prompt engineering strategies.",
          "API response time cut from 17s to 11s.",
          "Integrations with Strapi, OpenAI, Google Ads and Facebook Ads on AWS.",
        ],
        stack: ["Vue.js", "React", "Node.js", "Strapi"],
      },
      {
        company: "Influu",
        role: "Frontend Software Engineer",
        period: "2021 — 2022",
        points: [
          "Dashboards and marketing platforms for 300+ influencers.",
          "Google PageSpeed from 65 to 98 and ~15% more organic traffic through SEO.",
        ],
        stack: ["React", "Vue.js", "Node.js", "SEO"],
      },
    ],
  },
  about: {
    eyebrow: "About",
    title: "From physics to frontend.",
    paragraphs: [
      "I hold a Master's in Physics from UFCG and found in web development the same joy of modeling complex problems and making them simple. Today I build enterprise HR apps on SAP Fiori and web products with React, Vue and Node.js.",
      "I like fast interfaces, code that's easy to delete and tools that save other developers time — which is why many of my side projects are extensions and utilities. I also ship AI features with LLMs, RAG and LangChain.",
    ],
    stackTitle: "Toolbox",
    stack: [
      { label: "Frontend", items: "React, Vue.js, TypeScript, SAPUI5, Tailwind" },
      { label: "Backend", items: "Node.js, NestJS, Django, REST, GraphQL" },
      { label: "Data", items: "PostgreSQL, MongoDB, MariaDB" },
      { label: "AI", items: "LLMs, RAG, LangChain, Whisper" },
      { label: "Delivery", items: "Git, GitLab CI/CD, Scrum, Figma, AWS" },
    ],
    educationTitle: "Education",
    education: [
      { title: "SAP Certified Development Associate", detail: "SAP Fiori Application Developer" },
      { title: "Postgraduate in Software Engineering", detail: "Faculdade Metropolitana · 2025" },
      { title: "Master's in Physics", detail: "UFCG · 2018 — 2020" },
      { title: "Bachelor's in Physics", detail: "UEPB · 2014 — 2018" },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's talk.",
    lead: "Have a role, a project or just want to swap ideas? Send a message or write straight to my email.",
    name: "Name",
    email: "Email",
    message: "Message",
    send: "Send message",
    sending: "Sending…",
    success: "Message sent. I'll reply soon!",
    error: "Couldn't send it. Please use email instead.",
  },
  footer: {
    built: "Built with Next.js and Tailwind CSS",
    top: "Back to top",
  },
};

export default enUS;
