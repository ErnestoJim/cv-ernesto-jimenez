document.addEventListener('DOMContentLoaded', () => {
  const translations = {
    skip: 'Skip to content', nav_label: 'Main navigation', nav_work: 'Work', nav_experience: 'Experience', nav_contact: 'Contact', print: 'Print / PDF',
    eyebrow: 'SOFTWARE ARCHITECTURE · TECHNICAL LEADERSHIP',
    hero_title: 'Architecture that works. Teams that move forward<span class="accent">.</span>',
    hero_lead: 'I’m Ernesto Jimenez. I design and modernize enterprise systems, lead engineering teams, and turn complex technical decisions into solutions that can be built and operated.',
    see_work: 'Explore my work <span aria-hidden="true">↗</span>', contact_me: 'Get in touch <span aria-hidden="true">→</span>', location: 'Madrid, Spain · 15+ years of experience',
    specialties_label: 'Areas of expertise', panel_label: 'WHAT I WORK ON', focus_arch: 'Cloud architecture and modernization', focus_engineering: '.NET engineering and distributed systems', focus_leadership: 'Technical leadership and AI adoption',
    impact_label: 'Highlights', impact_years: 'years in software engineering', impact_cloud_word: 'Cloud', impact_apps: 'enterprise platform modernization', impact_lead_word: 'Leadership', impact_lambda: 'teams, technical decisions, and training',
    work_kicker: 'SELECTED WORK', work_title: 'Real problems. Concrete decisions.', work_intro: 'A selection of initiatives where I contributed design, implementation, or technical leadership.',
    case_cloud_title: 'Enterprise cloud modernization', case_cloud_body: 'I contributed to the target architecture and led technical work in a large-scale cloud modernization program. The work included application migration, system integration, and evolution of existing technology.', case_cloud_foot: 'AWS architecture · Migration · Integration',
    case_lambda_title: 'Faster API cold starts', case_lambda_body: 'I evaluated runtimes and optimized serverless APIs to significantly reduce startup time. Depending on each service’s constraints, I worked with JavaScript, Python, or .NET.', case_lambda_foot: 'AWS Lambda · .NET · JavaScript · Python',
    case_platform_label: '03 / PLATFORM', case_iac_title: 'Reusable infrastructure', case_iac_body: 'I designed Terraform modules and GitHub Actions pipelines to standardize AWS provisioning and deployments across projects and environments.', case_iac_foot: 'Terraform · GitHub Actions · CI/CD',
    confidentiality: 'These cases are presented in general terms to respect the confidentiality of projects and clients.', experience_kicker: 'EXPERIENCE', experience_title: 'From implementation to architectural judgment.', experience_intro: 'I have worked in scientific publishing, wind energy, oil and gas, and airport infrastructure.',
    softtek_print_1: 'Designed target AWS architectures to modernize enterprise applications and integrations.', softtek_print_2: 'Reusable Terraform modules and GitHub Actions CI/CD pipelines across projects.', softtek_print_3: 'Evaluated runtimes and optimized serverless APIs to reduce startup latency.', softtek_sector: ' / scientific publishing', softtek_date: '2022 — Present', softtek_role: 'Senior developer → Tech Lead → Cross-team technical advisor', softtek_body: 'AWS architecture, enterprise integration, and leadership of development teams. I work with client stakeholders on technical decisions and priorities. I also deliver practical AI-assisted development sessions.',
    akka_print: 'Maintenance, data collection, and update tools for equipment in remote locations.', akka_sector: ' / wind energy', akka_date: '2021 — 2022', akka_role: 'Senior developer', akka_body: 'Embedded C and shell software for wind-turbine control and maintenance, including offline tools and critical production incidents.',
    ineco_sector: ' / airport infrastructure', ineco_date: '2021', ineco_role: 'Software analyst and developer', ineco_body: 'Modernized a purchasing and control system and built new features with .NET and Angular.',
    esvenca_print: 'Enterprise systems integration and direct coordination with business stakeholders.', esvenca_date: '2012 — 2016', esvenca_role: 'Senior analyst-developer → Development manager', esvenca_body: 'I led an in-house development department. We built offline field systems, evaluation tools, and BI solutions for management.',
    earlier_summary: 'View earlier experience <span aria-hidden="true">+</span>', earlier_body: 'APARA (2020) · Minsait (2019–2020) · TEAMNET (2018–2019) · SOAINT (2016–2017) · Adamantio (2011–2012) · Styc (2009–2010)',
    about_kicker: 'HOW I WORK', about_title: 'I design for the long term. I build with practical constraints in mind.', about_body: 'I combine hands-on engineering, platform modernization, and technical leadership. I focus on understanding business constraints, choosing suitable technology, and working with teams until a solution succeeds in practice.', skills_label: 'Areas of expertise', skill_arch: 'Software architecture', skill_distributed: 'Distributed systems',
    education: 'Systems Engineering, Universidad de Oriente · Master’s in Big Data, Universidad Europea<br>Native Spanish · Professional English',
    contact_kicker: 'LET’S TALK', contact_title: 'Working on an architecture or engineering challenge?', contact_body: 'I’m interested in software modernization, cloud architecture, and technical leadership.', back_top: 'Back to top ↑'
  };
  const nodes = [...document.querySelectorAll('[data-i18n]')];
  const ariaNodes = [...document.querySelectorAll('[data-i18n-aria]')];
  const spanish = new Map(nodes.map(node => [node, node.innerHTML]));
  const spanishAria = new Map(ariaNodes.map(node => [node, node.getAttribute('aria-label')]));
  const langBtn = document.getElementById('lang-btn');
  const titleEs = document.title;
  const description = document.querySelector('meta[name="description"]');
  const descriptionEs = description.content;
  const ogTitle = document.querySelector('meta[property="og:title"]');
  const ogDescription = document.querySelector('meta[property="og:description"]');
  const ogTitleEs = ogTitle.content;
  const ogDescriptionEs = ogDescription.content;
  function setLanguage(lang) {
    const english = lang === 'en';
    for (const node of nodes) node.innerHTML = english ? translations[node.dataset.i18n] : spanish.get(node);
    for (const node of ariaNodes) node.setAttribute('aria-label', english ? translations[node.dataset.i18nAria] : spanishAria.get(node));
    document.documentElement.lang = lang;
    document.title = english ? 'Ernesto Jimenez | Software architecture and technical leadership' : titleEs;
    description.content = english ? 'Ernesto Jimenez: software architect and Tech Lead specializing in .NET, AWS, and enterprise modernization.' : descriptionEs;
    ogTitle.content = english ? document.title : ogTitleEs;
    ogDescription.content = english ? 'Software architecture, cloud modernization, and technical leadership. Madrid, Spain.' : ogDescriptionEs;
    langBtn.textContent = english ? 'ES' : 'EN';
    langBtn.setAttribute('aria-label', english ? 'Cambiar a español' : 'Switch to English');
    try { localStorage.setItem('cv-language', lang); } catch (_) {}
  }
  langBtn.addEventListener('click', () => setLanguage(document.documentElement.lang === 'es' ? 'en' : 'es'));
  document.getElementById('print-btn').addEventListener('click', () => window.print());
  document.getElementById('year').textContent = new Date().getFullYear();
  try { if (localStorage.getItem('cv-language') === 'en') setLanguage('en'); } catch (_) {}
});
