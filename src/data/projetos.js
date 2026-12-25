/**
 * projetos.js - Dados dos projetos para exibição no portfólio
 * Cada projeto possui título, descrição, imagem, tech stack e links
 * status/descricao aceitam string (mesmo texto nos dois idiomas) ou { pt, en }
 * estado: "dev" | "live" | "done" — define a cor do status no repertório
 * statusDate aceita uma data YYYY.MM.DD ou true para usar a data atual
 */

const PROJETOS = [
  {
    titulo: "GMC (Granja Mult Core)",
    estado: "live",
    status: { pt: "Em funcionamento", en: "Live" },
    statusDate: false,
    descricao: {
      pt: "Gestão avícola do ovo comprado ao lote vendido: rastreabilidade por lote, estoque, vacinação, vendas e análise de custo e lucro. Projeto Integrador do CEUB, com equipe de 5 pessoas sob minha liderança técnica. Vencedor do Prêmio Projeto Destaque 2/2026 do UniCEUB, categoria Inovação.",
      en: "Poultry management from purchased egg to sold batch: batch traceability, inventory, vaccination, sales, cost and profit analysis. CEUB capstone project, built by a team of 5 under my technical lead. Winner of the UniCEUB Featured Project Award (2/2026) in Innovation.",
    },
    imagem: "assets/images/banner-gmc.webp",
    logo: "assets/images/logo-gmc.png",
    tech: ["React", "TypeScript", "Material UI", "Node.js", "Express", "PostgreSQL"],
    site: "https://app.granjamultcore.com.br/",
    repoPrivado: true, // código sob contrato — botão abre aviso de projeto privado
  },
  {
    titulo: "Fate Light",
    estado: "live",
    status: { pt: "Em funcionamento", en: "Live" },
    statusDate: false,
    descricao: {
      pt: "Gestão financeira e operacional para freelancers: clientes, cobranças, despesas e vencimento de domínios, com alertas e um assistente de IA que consulta e cria registros.",
      en: "Financial and operations management for freelancers: clients, billing, expenses and domain renewals, with alerts and an AI assistant that looks up and creates records.",
    },
    imagem: "assets/images/banner-fate-light.webp",
    logo: "assets/images/fate-light.png",
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "PostgreSQL", "Vercel AI SDK"],
    site: "https://fatelight-alpha.vercel.app/",
    repo: "https://github.com/RDEsley/Fate-Light",
  },
  {
    titulo: "Evolyn · Core Quest",
    estado: "live",
    status: { pt: "Em funcionamento", en: "Live" },
    statusDate: false,
    descricao: {
      pt: "App mobile-first de evolução pessoal gamificada: treinos, rotinas e alimentação viram XP, sequências e conquistas. Funciona offline, envia notificações push e tem apps Android e iOS via Capacitor.",
      en: "Mobile-first gamified personal growth app: workouts, routines and meals turn into XP, streaks and achievements. Works offline, sends push notifications and builds for Android and iOS with Capacitor.",
    },
    imagem: "assets/images/banner-evolyn.webp",
    logo: "assets/images/evolyn-logo.png",
    tech: ["React 19", "TypeScript", "Vite", "Express", "PostgreSQL", "Capacitor"],
    site: "https://evolyn-core-quest.vercel.app",
    repo: "https://github.com/RDEsley/Evolyn-Core-Quest",
  },
  {
    titulo: "DecideYou",
    estado: "live",
    status: { pt: "Em funcionamento", en: "Live" },
    statusDate: false,
    descricao: {
      pt: "Sugere a próxima refeição com o que a pessoa tem em casa e guia o preparo passo a passo, com troca de ingredientes em falta, ajuste de porções e 87 receitas próprias.",
      en: "Suggests your next meal from what you have at home and guides you step by step, with swaps for missing ingredients, adjustable servings and 87 original recipes.",
    },
    imagem: "assets/images/banner-decideyou.webp",
    logo: "assets/images/decideyou-logo.webp",
    logoEstilo: "square",
    tech: ["Next.js", "React", "TypeScript", "PostgreSQL", "Drizzle", "Better Auth"],
    site: "https://decide-you.vercel.app",
    repo: "https://github.com/RDEsley/DecideYou",
  },
  {
    titulo: "Insta Analytics",
    estado: "done",
    status: { pt: "Finalizado", en: "Completed" },
    statusDate: false,
    descricao: {
      pt: "Análise de perfis públicos do Instagram: ranking de posts por engajamento, melhor dia e horário, hashtags e formatos, com recomendações e exportação em CSV e JSON. Projeto Integrador I do CEUB, com equipe de 3 pessoas sob minha liderança.",
      en: "Analysis of public Instagram profiles: post ranking by engagement, best day and time, hashtags and formats, with recommendations and CSV and JSON export. CEUB Integrator Project I, built by a team of 3 that I led.",
    },
    imagem: "assets/images/banner-instaanalytics.webp?v=20261224",
    logo: "assets/images/instaanalytics.jpg",
    logoEstilo: "square",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Cypress"],
    site: "https://insta-analytics.vercel.app/",
    repo: "https://github.com/RDEsley/InstaAnalytics",
  },
  {
    titulo: "SASens - Sistema de Análise de Sentimentos",
    estado: "done",
    status: { pt: "Finalizado", en: "Completed" },
    statusDate: false,
    descricao: {
      pt: "Sistema de análise de sentimentos para textos e postagens, com classificação automática em positivo, negativo e neutro, explicação descritiva e dashboard de tendência temporal. Projeto Integrador I do CEUB.",
      en: "Sentiment analysis system for texts and posts, with automatic positive/negative/neutral classification, descriptive explanations, and a temporal trend dashboard. CEUB Integrator Project I.",
    },
    imagem: "assets/images/banner-sasens.webp",
    logo: "assets/images/Sasens-logo.webp",
    logoEstilo: "wide",
    tech: ["Python", "FastAPI", "React", "Hugging Face"],
    repo: "https://github.com/RDEsley/SASens",
  },
  {
    titulo: "Casas de Oração",
    estado: "live",
    status: { pt: "Em funcionamento", en: "Live" },
    statusDate: false,
    descricao: {
      pt: "Encontre a casa de oração mais próxima em todo o Brasil, por dia, período e distância, com GPS, favoritos e rotas. Projeto independente, sem vínculo com a instituição.",
      en: "Find the nearest prayer house anywhere in Brazil by day, time and distance, with GPS, favorites and directions. Independent project, not affiliated with the institution.",
    },
    imagem: "assets/images/banner-ccb-brasilia.webp?v=20261224",
    logo: "assets/images/ccb-brasilia-logo.webp",
    logoEstilo: "square",
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "LocalStorage"],
    site: "https://casas-de-oracao.vercel.app",
    repo: "https://github.com/RDEsley/Casas-de-Oracao",
  },
  {
    titulo: "Fate Eight Tech",
    estado: "live",
    status: { pt: "Em funcionamento", en: "Live" },
    statusDate: false,
    descricao: {
      pt: "Site da Fate Eight Tech, uma empresa de Marketing Digital e desenvolvimento de Softwares.",
      en: "Website for Fate Eight Tech, a Digital Marketing and Software Development company.",
    },
    imagem: "assets/images/banner-fate-eight-tech.webp",
    logo: "assets/images/fateeighttech.png",
    logoEstilo: "compact",
    tech: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/fateeighttech",
    site: "https://fateeight.com.br",
  },
];
