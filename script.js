document.addEventListener('DOMContentLoaded', () => {
  const translations = {
    skip: 'Skip to content',
    sidebar_label: 'Notebook index',
    sidebar_title: 'Architecture<br>notebook',
    sidebar_subtitle: 'Ernesto Jimenez<br>Madrid, Spain',
    sidebar_note: 'Architecture that can be built, operated, and improved.',
    nav_label: 'Main navigation',
    index_label: 'INDEX',
    nav_intro: 'Cover', nav_work: 'Decisions', nav_experience: 'Experience', nav_method: 'Method', nav_contact: 'Contact',
    print: 'Print / PDF ↗',
    cover_label: 'NOTEBOOK / 00', cover_revision: 'MADRID · EDITION 01',
    eyebrow: 'SOFTWARE ARCHITECTURE · TECHNICAL LEADERSHIP',
    hero_title: 'Think through the system.<br> <em>Make it work.</em>',
    hero_lead: 'I’m Ernesto Jimenez. I design and modernize enterprise systems, lead engineering teams, and turn complex technical decisions into solutions that can be built and operated.',
    see_work: 'Explore decisions <span aria-hidden="true">↗</span>',
    contact_me: 'Write to me <span aria-hidden="true">→</span>',
    diagram_label: 'Abstract diagram of the working process',
    diagram_caption: 'FIG. 01 — FROM NEED TO SYSTEM',
    diagram_need: 'Need', diagram_decision: 'Decision', diagram_delivery: 'System',
    diagram_note: 'Good architecture remains useful after deployment.',
    location: 'Madrid, Spain · 15+ years of experience',
    work_index: '01 / DECISIONS', work_kicker: 'SELECTED WORK',
    work_title: 'Three problems.<br> <em>Three ways to approach them.</em>',
    work_intro: 'A selection of initiatives where I contributed design, implementation, or technical leadership.',
    case_cloud_title: 'Enterprise cloud modernization',
    case_cloud_body: 'I contributed to the target architecture and led technical work in a large-scale cloud modernization program. The work included application migration, system integration, and evolution of existing technology.',
    case_cloud_foot: 'AWS architecture · Migration · Integration',
    sketch_legacy: 'existing', sketch_integration: 'integration',
    case_lambda_title: 'Faster API cold starts',
    case_lambda_body: 'I evaluated runtimes and optimized serverless APIs to significantly reduce startup time. Depending on each service’s constraints, I worked with JavaScript, Python, or .NET.',
    case_lambda_foot: 'AWS Lambda · .NET · JavaScript · Python',
    sketch_observe: 'observe', sketch_choose: 'choose', sketch_optimize: 'optimize',
    case_platform_label: '03 / PLATFORM', case_iac_title: 'Reusable infrastructure',
    case_iac_body: 'I designed Terraform modules and GitHub Actions pipelines to standardize AWS provisioning and deployments across projects and environments.',
    case_iac_foot: 'Terraform · GitHub Actions · CI/CD',
    sketch_pattern: 'pattern', sketch_module: 'module', sketch_deploy: 'deploy',
    confidentiality: 'These cases are presented in general terms to respect the confidentiality of projects and clients.',
    experience_index: '02 / EXPERIENCE', experience_kicker: 'EXPERIENCE',
    experience_title: 'From implementation<br> <em>to architectural judgment.</em>',
    experience_intro: 'I have worked in scientific publishing, wind energy, oil and gas, and airport infrastructure.',
    softtek_sector: '/ scientific publishing', softtek_date: '2022 — Present',
    softtek_role: 'Senior developer → Tech Lead → Cross-team technical advisor',
    softtek_body: 'AWS architecture, enterprise integration, and leadership of development teams. I work with client stakeholders on technical decisions and priorities. I also deliver practical AI-assisted development sessions.',
    softtek_print_1: 'Designed target AWS architectures to modernize enterprise applications and integrations.',
    softtek_print_2: 'Reusable Terraform modules and GitHub Actions CI/CD pipelines across projects.',
    softtek_print_3: 'Evaluated runtimes and optimized serverless APIs to reduce startup latency.',
    akka_sector: '/ wind energy', akka_date: '2021 — 2022', akka_role: 'Senior developer',
    akka_body: 'Embedded C and shell software for wind-turbine control and maintenance, including offline tools and critical production incidents.',
    akka_print: 'Maintenance, data collection, and update tools for equipment in remote locations.',
    ineco_sector: '/ airport infrastructure', ineco_date: '2021', ineco_role: 'Software analyst and developer',
    ineco_body: 'Modernized a purchasing and control system and built new features with .NET and Angular.',
    esvenca_date: '2012 — 2016', esvenca_role: 'Senior analyst-developer → Development manager',
    esvenca_body: 'I led an in-house development department. We built offline field systems, evaluation tools, and BI solutions for management.',
    esvenca_print: 'Enterprise systems integration and direct coordination with business stakeholders.',
    earlier_summary: 'View earlier experience <span aria-hidden="true">+</span>',
    earlier_body: 'APARA (2020) · Minsait (2019–2020) · TEAMNET (2018–2019) · SOAINT (2016–2017) · Adamantio (2011–2012) · Styc (2009–2010)',
    method_index: '03 / METHOD', about_kicker: 'HOW I WORK',
    about_title: 'I design for the long term.<br> <em>I build with practical constraints in mind.</em>',
    about_body: 'I combine hands-on engineering, platform modernization, and technical leadership. I focus on understanding business constraints, choosing suitable technology, and working with teams until a solution succeeds in practice.',
    method_1: 'Understand before choosing technology.',
    method_2: 'Design for those who build and operate.',
    method_3: 'Leave a foundation the team can evolve.',
    toolbox_label: 'FREQUENT<br> TOOLS', skills_label: 'Areas of expertise',
    skill_arch: 'Software architecture', skill_distributed: 'Distributed systems',
    education: 'Systems Engineering, Universidad de Oriente · Master’s in Big Data, Universidad Europea<br>Native Spanish · Professional English',
    contact_index: '04 / CONTACT', contact_kicker: 'NEXT CONVERSATION',
    contact_title: 'The best decisions<br> <em>begin with a conversation.</em>',
    contact_body: 'I’m interested in software modernization, cloud architecture, and technical leadership.',
    back_top: 'Back to the beginning ↑'
  };
  const textNodes = [...document.querySelectorAll('[data-i18n]')];
  const ariaNodes = [...document.querySelectorAll('[data-i18n-aria]')];
  const spanishText = new Map(textNodes.map(node => [node, node.innerHTML]));
  const spanishAria = new Map(ariaNodes.map(node => [node, node.getAttribute('aria-label')]));
  const langBtn = document.getElementById('lang-btn');
  const description = document.querySelector('meta[name="description"]');
  const ogTitle = document.querySelector('meta[property="og:title"]');
  const ogDescription = document.querySelector('meta[property="og:description"]');
  const spanishMeta = {
    title: document.title,
    description: description.content,
    ogTitle: ogTitle.content,
    ogDescription: ogDescription.content
  };
  function setLanguage(lang) {
    const english = lang === 'en';
    for (const node of textNodes) node.innerHTML = english ? translations[node.dataset.i18n] : spanishText.get(node);
    for (const node of ariaNodes) node.setAttribute('aria-label', english ? translations[node.dataset.i18nAria] : spanishAria.get(node));
    document.documentElement.lang = lang;
    document.title = english ? 'Ernesto Jimenez | Software architecture and technical leadership' : spanishMeta.title;
    description.content = english ? 'Ernesto Jimenez: software architecture, technical leadership, and system modernization.' : spanishMeta.description;
    ogTitle.content = english ? document.title : spanishMeta.ogTitle;
    ogDescription.content = english ? 'A working notebook on architecture, engineering, and teams.' : spanishMeta.ogDescription;
    langBtn.textContent = english ? 'ES' : 'EN';
    langBtn.setAttribute('aria-label', english ? 'Cambiar a español' : 'Switch to English');
    try { localStorage.setItem('cv-language', lang); } catch (_) {}
  }
  langBtn.addEventListener('click', () => setLanguage(document.documentElement.lang === 'es' ? 'en' : 'es'));
  document.getElementById('print-btn').addEventListener('click', () => window.print());
  document.getElementById('year').textContent = new Date().getFullYear();
  try { if (localStorage.getItem('cv-language') === 'en') setLanguage('en'); } catch (_) {}
});
