/**
 * Gera os currículos em PDF (PT e EN) em /public.
 * Uso: node scripts/generate-resume.mjs  (requer Playwright com Chromium instalado)
 * PDF de texto selecionável, uma coluna e títulos padrão, para leitura por ATS.
 */
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const contact = {
  name: "Leonardo Malini Coradini",
  location: { pt: "Espírito Santo, Brasil", en: "Espírito Santo, Brazil" },
  email: "leomalini61@gmail.com",
  phone: "+55 27 98883-0747",
  linkedin: "linkedin.com/in/leonardo-malini-coradini",
  github: "github.com/leomalini",
  site: "leonardocoradini.vercel.app",
};

const data = {
  pt: {
    file: "curriculo-leonardo-coradini.pdf",
    lang: "pt-BR",
    headline: "Desenvolvedor Full Stack | Automação, Integrações e IA",
    h: { summary: "Resumo profissional", exp: "Experiência profissional", projects: "Projetos", skills: "Competências técnicas" },
    summary:
      "Desenvolvedor Full Stack com mais de seis anos na área de tecnologia e atuação em plataformas de grandes marcas como Flamengo, Boca Rosa, Águia Branca Seminovos e Braveo. Desenvolvo do frontend ao backend com React, Next.js, TypeScript, C# e .NET, com foco em performance, experiência do usuário, integrações via API (GraphQL, REST e webhooks) e automação de processos com inteligência artificial.",
    jobs: [
      {
        role: "Desenvolvedor Full Stack", company: "Globalsys", place: "Vila Velha, ES", period: "Set 2025 – Atual",
        bullets: [
          "Desenvolvimento web e de CMS para o Flamengo: páginas do site oficial e plataforma de gestão de conteúdo usada pela equipe do clube.",
          "Dashboard de métricas internas para a Boca Rosa, integrando dados de diferentes fontes em painéis com KPIs e gráficos interativos.",
          "Frontend do marketplace Braveo com React, Next.js, Tailwind CSS e GraphQL, com foco na experiência do usuário e no fluxo de compra.",
          "Desenvolvimento da experiência de busca e compra da plataforma Águia Branca Seminovos.",
          "APIs e serviços em C# e .NET; integrações com APIs GraphQL e REST para produtos, pedidos e pagamentos.",
          "Migração de módulos para TypeScript e otimização de performance de carregamento e renderização.",
        ],
      },
      {
        role: "Estagiário Frontend", company: "Globalsys", place: "Vila Velha, ES", period: "Jun 2024 – Ago 2025",
        bullets: [
          "Desenvolvimento de funcionalidades e correção de bugs com React, Next.js e TypeScript.",
          "Criação de protótipos e componentes interativos; participação em reuniões de produto com times multifuncionais.",
        ],
      },
      {
        role: "Estagiário de Desenvolvimento", company: "Leaf", place: "Vitória, ES", period: "Mai 2023 – Jun 2024",
        bullets: [
          "Automação de processos (RPA) com Selenium, otimizando fluxos internos.",
          "Novas funcionalidades e correções em sistema de gestão interna com C#, .NET e Windows Forms.",
        ],
      },
    ],
    projects: [
      {
        name: "AdvTool", tag: "Projeto próprio · SaaS",
        text: "Plataforma de gestão para escritórios de advocacia: acompanhamento processual, CRM de clientes, agenda, financeiro com cobranças via InfinitePay, dashboards e assistente de IA integrado ao WhatsApp.",
      },
    ],
    skills: [
      ["Frontend", "React, Next.js, TypeScript, JavaScript, Tailwind CSS, HTML, CSS"],
      ["Backend e dados", "C#, .NET, Node.js, GraphQL, APIs REST, SQL Server"],
      ["Automação e IA", "Agentes de IA, LLMs, automação no WhatsApp, integrações via API e webhooks, RPA, Selenium"],
      ["Ferramentas e práticas", "Git, GitHub, Vercel, CMS, Vitest, TDD, SEO, performance web"],
    ],
  },
  en: {
    file: "resume-leonardo-coradini-en.pdf",
    lang: "en",
    headline: "Full Stack Developer | Automation, Integrations and AI",
    h: { summary: "Summary", exp: "Work experience", projects: "Projects", skills: "Technical skills" },
    summary:
      "Full Stack Developer with more than six years in tech, working on platforms for major brands such as Flamengo, Boca Rosa, Águia Branca Seminovos and Braveo. I build from frontend to backend with React, Next.js, TypeScript, C# and .NET, focused on performance, user experience, API integrations (GraphQL, REST and webhooks) and AI-powered process automation.",
    jobs: [
      {
        role: "Full Stack Developer", company: "Globalsys", place: "Vila Velha, Brazil", period: "Sep 2025 – Present",
        bullets: [
          "Web and CMS development for Flamengo: official website pages and the content management platform used by the club's team.",
          "Internal metrics dashboard for Boca Rosa, integrating data from multiple sources into panels with KPIs and interactive charts.",
          "Built the Braveo marketplace frontend with React, Next.js, Tailwind CSS and GraphQL, focused on user experience and the purchase flow.",
          "Developed the search and buying experience for the Águia Branca Seminovos platform.",
          "APIs and services in C# and .NET; GraphQL and REST API integrations for products, orders and payments.",
          "Migrated modules to TypeScript and optimized loading and rendering performance.",
        ],
      },
      {
        role: "Frontend Intern", company: "Globalsys", place: "Vila Velha, Brazil", period: "Jun 2024 – Aug 2025",
        bullets: [
          "Built features and fixed bugs with React, Next.js and TypeScript.",
          "Created prototypes and interactive components; took part in product meetings with cross-functional teams.",
        ],
      },
      {
        role: "Development Intern", company: "Leaf", place: "Vitória, Brazil", period: "May 2023 – Jun 2024",
        bullets: [
          "Process automation (RPA) with Selenium, streamlining internal workflows.",
          "New features and fixes in an internal management system with C#, .NET and Windows Forms.",
        ],
      },
    ],
    projects: [
      {
        name: "AdvTool", tag: "Own product · SaaS",
        text: "Management platform for law firms: case tracking, client CRM, calendar, finance with InfinitePay billing, dashboards and an AI assistant integrated with WhatsApp.",
      },
    ],
    skills: [
      ["Frontend", "React, Next.js, TypeScript, JavaScript, Tailwind CSS, HTML, CSS"],
      ["Backend and data", "C#, .NET, Node.js, GraphQL, REST APIs, SQL Server"],
      ["Automation and AI", "AI agents, LLMs, WhatsApp automation, API and webhook integrations, RPA, Selenium"],
      ["Tools and practices", "Git, GitHub, Vercel, CMS, Vitest, TDD, SEO, web performance"],
    ],
  },
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const html = (d, lang) => `<!DOCTYPE html>
<html lang="${d.lang}"><head><meta charset="utf-8">
<title>${contact.name} – ${esc(d.headline)}</title>
<style>
  @page { size: A4; margin: 16mm 16mm 14mm; }
  * { box-sizing: border-box; }
  body { font-family: "Inter", "Helvetica Neue", Arial, sans-serif; color: #111827; font-size: 10.2pt; line-height: 1.45; margin: 0; }
  h1 { font-size: 21pt; margin: 0; letter-spacing: -0.02em; }
  .headline { font-size: 11.5pt; color: #2563eb; margin: 2px 0 6px; font-weight: 600; }
  .contact { color: #4b5563; font-size: 9.2pt; }
  .contact a { color: inherit; text-decoration: none; }
  h2 { font-size: 10.5pt; text-transform: uppercase; letter-spacing: 0.06em; color: #2563eb; border-bottom: 1px solid #e5e7eb; padding-bottom: 3px; margin: 16px 0 8px; }
  .job { margin-bottom: 10px; break-inside: avoid; }
  .row { display: flex; justify-content: space-between; gap: 12px; }
  .role { font-weight: 600; }
  .meta { color: #6b7280; font-size: 9.2pt; white-space: nowrap; }
  ul { margin: 4px 0 0; padding-left: 16px; }
  li { margin: 2px 0; }
  p { margin: 0; }
  .skills p { margin: 3px 0; }
</style></head>
<body>
  <header>
    <h1>${contact.name}</h1>
    <p class="headline">${esc(d.headline)}</p>
    <p class="contact">${contact.location[lang]} · <a href="mailto:${contact.email}">${contact.email}</a> · ${contact.phone}<br>
    <a href="https://www.${contact.linkedin}">${contact.linkedin}</a> · <a href="https://${contact.github}">${contact.github}</a> · <a href="https://${contact.site}">${contact.site}</a></p>
  </header>
  <section><h2>${d.h.summary}</h2><p>${esc(d.summary)}</p></section>
  <section><h2>${d.h.exp}</h2>
    ${d.jobs.map((j) => `<div class="job">
      <div class="row"><span><span class="role">${esc(j.role)}</span> · ${j.company}</span><span class="meta">${j.period} · ${j.place}</span></div>
      <ul>${j.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div>`).join("")}
  </section>
  <section><h2>${d.h.projects}</h2>
    ${d.projects.map((p) => `<div class="job"><div class="row"><span class="role">${p.name}</span><span class="meta">${p.tag}</span></div><p>${esc(p.text)}</p></div>`).join("")}
  </section>
  <section class="skills"><h2>${d.h.skills}</h2>
    ${d.skills.map(([k, v]) => `<p><strong>${k}:</strong> ${esc(v)}</p>`).join("")}
  </section>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage();
for (const lang of ["pt", "en"]) {
  const d = data[lang];
  await page.setContent(html(d, lang), { waitUntil: "load" });
  writeFileSync(`public/${d.file}`, await page.pdf({ format: "A4", printBackground: true, preferCSSPageSize: true, tagged: true }));
  console.log("public/" + d.file);
}
await browser.close();
