import { Content } from "./types";

const ptBR: Content = {
  meta: {
    title: "Renato F. Ordonho — Desenvolvedor Fullstack",
    description:
      "Desenvolvedor fullstack com 5+ anos em React, TypeScript, Vue.js, Node.js e SAPUI5. Projetos, experiência e contato.",
  },
  nav: {
    work: "Projetos",
    experience: "Experiência",
    about: "Sobre",
    contact: "Contato",
    resume: "Currículo",
    switchLocale: "EN",
  },
  hero: {
    status: "Aberto a oportunidades remotas internacionais",
    role: "Desenvolvedor Fullstack",
    lead: "Construo aplicações web rápidas e bem estruturadas com React, TypeScript, Vue.js e Node.js — e ferramentas que deixam outros desenvolvedores mais produtivos.",
    ctaWork: "Ver projetos",
    ctaContact: "Entrar em contato",
    scroll: "Role",
    location: "Campina Grande, Brasil",
  },
  work: {
    eyebrow: "Selecionados",
    title: "Projetos pessoais",
    intro:
      "Do desktop ao navegador, escolhidos por resolverem problemas reais que encontrei no dia a dia.",
    code: "Código",
    private: "Repositório privado",
    projects: [
      {
        id: "xbridge",
        name: "XBridge",
        kind: "App desktop · Windows",
        tagline: "PlayStation na mão. Xbox no jogo.",
        description:
          "Transforma um controle estilo PlayStation em um controle Xbox 360 virtual para jogos que usam XInput. Inclui testador ao vivo, mapeamentos personalizáveis e captura HID crua, com suporte de protocolo construído a partir de capturas de dispositivos reais.",
        highlights: [
          "Electron + TypeScript com uma ponte nativa em C#/.NET 8",
          "Saída virtual via ViGEmBus e ocultação do controle físico com HidHide",
          "Instalador e executável portátil, sem runtime .NET para o usuário",
        ],
        stack: ["Electron", "TypeScript", "C# / .NET", "HID"],
        repo: "https://github.com/Renato-FO/xbridge",
        visual: "xbridge",
      },
      {
        id: "ui5-devtools",
        name: "UI5 DevTools",
        kind: "Extensão Chrome · MV3",
        tagline: "O DevTools que faltava para SAPUI5 e Fiori.",
        description:
          "Extensão 100% client-side para inspecionar aplicações SAPUI5: captura e decodifica requisições OData, faz replay e diff de chamadas, simula respostas e edita controles e modelos ao vivo — recursos que não existem no inspetor oficial.",
        highlights: [
          "Replay, diff e mock local de requisições OData, inclusive $batch",
          "Árvore de controles com element picker e edição ao vivo de bindings",
          "Exporta chamadas como cURL ou fetch(), redigindo cabeçalhos sensíveis",
        ],
        stack: ["Vue 3", "Vite", "Tailwind CSS", "Vitest"],
        repo: "https://github.com/Renato-FO/ui5-devtools",
        visual: "devtools",
      },
      {
        id: "ui5-code-assist",
        name: "SAPUI5 Code Assist",
        kind: "Extensão VS Code / Cursor",
        tagline: "Autocomplete que entende SAPUI5.",
        description:
          "Autocomplete e documentação no hover para views XML, fragments e JavaScript do SAPUI5, a partir de um índice local de metadados — rápido e funcionando offline.",
        highlights: [
          "Sugestões de tags e atributos cientes do namespace XML",
          "Completa cadeias como this.getView().byId(\"…\").",
          "Detecta projetos SAPUI5 automaticamente para não poluir outros arquivos",
        ],
        stack: ["TypeScript", "VS Code API", "SAPUI5"],
        repo: "https://github.com/Renato-FO/UI5CodeAssist",
        visual: "codeassist",
      },
      {
        id: "thot",
        name: "Thot",
        kind: "App desktop · IA local",
        tagline: "Reuniões transcritas, sem sair da sua máquina.",
        description:
          "Assistente de reuniões que grava e transcreve chamadas em tempo real, separando a sua voz da dos outros participantes e reconhecendo quem fala nas próximas reuniões. Tudo roda localmente na GPU.",
        highlights: [
          "Whisper large-v3-turbo com prévia ao vivo e retranscrição final com contexto",
          "Identificação de falantes com cadastro de vozes",
          "Exporta e reimporta transcrições em TXT para correção manual",
        ],
        stack: ["Python", "Whisper", "CUDA", "uv"],
        visual: "thot",
      },
      {
        id: "bibliotheke",
        name: "Bibliotheke",
        kind: "Aplicação web",
        tagline: "Gestão de biblioteca com recomendações acadêmicas.",
        description:
          "Sistema completo de biblioteca para instituições de ensino: acervo, empréstimos, reservas, importação em massa e um assistente que recomenda livros por disciplina.",
        highlights: [
          "Monólito Django + React com sessão, CSRF e um único deploy",
          "Recomendações com TF-IDF e histórico de empréstimos por semestre",
          "Importação CSV/XLSX transacional com progresso em streaming (NDJSON)",
        ],
        stack: ["Django", "PostgreSQL", "React", "Vite"],
        repo: "https://github.com/Renato-FO/bibliotheke",
        visual: "bibliotheke",
      },
    ],
  },
  experience: {
    eyebrow: "Experiência",
    title: "Onde trabalhei",
    stats: [
      { value: "5+", label: "anos de experiência" },
      { value: "20+", label: "apps SAP Fiori entregues" },
      { value: "−60%", label: "de código legado removido" },
      { value: "65→98", label: "no Google PageSpeed" },
    ],
    jobs: [
      {
        company: "cHReative",
        role: "Frontend Software Engineer (SAP Fiori / SAPUI5)",
        period: "2022 — atual",
        points: [
          "Mais de 20 aplicações SAP Fiori para sistemas de RH usados por empresas com 5.000 a 10.000+ funcionários.",
          "Performance de frontend ~30% melhor com cache no cliente e menos chamadas de API.",
          "Refatoração que removeu ~60% do código legado e pipelines GitLab CI com 30+ deploys por semana.",
        ],
        stack: ["SAPUI5", "SAP Fiori", "TypeScript", "GitLab CI", "SAP BTP", "CAP", "CDS"],
      },
      {
        company: "Você Azul",
        role: "Software Engineer (Frontend / Full-Stack)",
        period: "2023 — 2025",
        points: [
          "Plataforma de gestão de dívidas com React, Vue.js e Node.js.",
          "Automação de fluxos financeiros que reduziu ~70% do trabalho operacional manual.",
          "Notificações por WhatsApp, SMS e e-mail com ~US$150/mês a menos em custos de API.",
        ],
        stack: ["React", "Vue.js", "Node.js", "PostgreSQL"],
      },
      {
        company: "Jornio_",
        role: "Software Engineer (Frontend / Web Platforms)",
        period: "2022",
        points: [
          "Funcionalidades com IA usando GPT-3 e estratégias de prompt engineering.",
          "Tempo de resposta da API reduzido de 17s para 11s.",
          "Integração com Strapi, OpenAI, Google Ads e Facebook Ads em ambiente AWS.",
        ],
        stack: ["Vue.js", "React", "Node.js", "Strapi"],
      },
      {
        company: "Influu",
        role: "Frontend Software Engineer",
        period: "2021 — 2022",
        points: [
          "Dashboards e plataformas de marketing para 300+ influenciadores.",
          "Google PageSpeed de 65 para 98 e ~15% mais tráfego orgânico com SEO.",
        ],
        stack: ["React", "Vue.js", "Node.js", "SEO"],
      },
    ],
  },
  about: {
    eyebrow: "Sobre",
    title: "Da física ao frontend.",
    paragraphs: [
      "Sou mestre em Física pela UFCG e encontrei no desenvolvimento web o mesmo prazer de modelar problemas complexos e torná-los simples. Hoje trabalho com aplicações corporativas de RH em SAP Fiori e com produtos web em React, Vue e Node.js.",
      "Gosto de interfaces rápidas, código fácil de apagar e ferramentas que poupam tempo de outros devs — por isso boa parte dos meus projetos pessoais são extensões e utilitários. Também trabalho com features de IA usando LLMs, RAG e LangChain.",
    ],
    stackTitle: "Ferramentas",
    stack: [
      { label: "Frontend", items: "React, Vue.js, TypeScript, SAPUI5, Tailwind" },
      { label: "Backend", items: "Node.js, NestJS, Django, REST, GraphQL" },
      { label: "Dados", items: "PostgreSQL, MongoDB, MariaDB" },
      { label: "IA", items: "LLMs, RAG, LangChain, Whisper" },
      { label: "Entrega", items: "Git, GitLab CI/CD, Scrum, Figma, AWS" },
    ],
    educationTitle: "Formação",
    education: [
      { title: "SAP Certified Development Associate", detail: "SAP Fiori Application Developer" },
      { title: "Pós-graduação em Engenharia de Software", detail: "Faculdade Metropolitana · 2025" },
      { title: "Mestrado em Física", detail: "UFCG · 2018 — 2020" },
      { title: "Bacharelado em Física", detail: "UEPB · 2014 — 2018" },
    ],
  },
  contact: {
    eyebrow: "Contato",
    title: "Vamos conversar.",
    lead: "Tem uma vaga, um projeto ou só quer trocar uma ideia? Mande uma mensagem ou escreva direto para o meu e-mail.",
    name: "Nome",
    email: "E-mail",
    message: "Mensagem",
    send: "Enviar mensagem",
    sending: "Enviando…",
    success: "Mensagem enviada. Respondo em breve!",
    error: "Não foi possível enviar. Tente pelo e-mail.",
  },
  footer: {
    built: "Feito com Next.js e Tailwind CSS",
    top: "Voltar ao topo",
  },
};

export default ptBR;
