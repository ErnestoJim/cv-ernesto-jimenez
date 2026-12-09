document.addEventListener("DOMContentLoaded", () => {
  const langBtn = document.getElementById("lang-btn");
  const exportBtn = document.getElementById("export-pdf-btn");
  const snowLayer = document.querySelector(".snow-layer");
  const translations = {
    toolbar_label: "Resume options",
    resume_label: "Ernesto Jimenez's resume",
    export_pdf: "Export PDF",
    meta_description: "Ernesto Jimenez's CV: AWS and .NET Solutions Architect, Technical Lead and cross-team technical advisor.",
    headline: "Solutions Architect (AWS &amp; .NET) · Technical Lead · Cross-Team Technical Advisor · AI Engineering Champion",
    location: "Madrid, Spain",
    summary_title: "Professional summary",
    summary: "Software engineer and technical lead with 15+ years of experience, including the last four as the architecture reference for the Royal Society of Chemistry, a global scientific publisher (57 journals, subscribers at 9,000+ institutions). Designed the target AWS architecture and led the migration of 50+ internal applications from on-premise infrastructure, negotiated architecture decisions directly with client stakeholders, and now act as a cross-team technical advisor and internal AI Champion. Deep background in .NET/C#, AWS, Terraform and CI/CD, with a pragmatic, performance-driven approach to technology selection. Earlier experience heading an in-house development department in oil and gas (field, BI and ERP-integrated systems) and in embedded software for wind-turbine control.",
    experience_title: "Experience",
    softtek_company: "Softtek — Client: Royal Society of Chemistry (RSC)",
    softtek_role: "Senior Software Developer → Technical Lead &amp; Cloud Architecture Referent → Cross-Team Technical Advisor",
    softtek_date: "May 2022 – Present",
    softtek_1: "Designed the target AWS architecture and led the technical side of migrating 50+ internal applications from on-premise servers to AWS, retiring legacy stacks. Estimated 20–30% annual reduction in infrastructure costs, with further savings from continuous adoption of newer, lower-cost technologies. Became the go-to reference on how applications should be structured in AWS.",
    softtek_2: "Built the integration services that connect the migrated applications, and new applications that replaced systems on obsolete technology stacks.",
    softtek_3: "Led several development teams of 5–6 engineers and took part in negotiations with the client to agree architecture decisions, trade-offs and roadmap.",
    softtek_4: "Cut AWS Lambda cold starts from 5+ seconds (up to ~10 s worst case) to under 1 second by rebuilding selected .NET APIs in JavaScript and Python, while optimizing within .NET where client constraints required keeping the stack.",
    softtek_5: "Designed reusable Terraform modules to standardize AWS provisioning across projects; all infrastructure as code, deployed through YAML-based GitHub Actions pipelines.",
    softtek_6: "Current role: cross-team technical advisor for the client, unblocking complex technical problems and designing new applications.",
    softtek_7: "Internal AI Champion for a 27-person client team: design and deliver a series of one-hour live-demo sessions on AI-assisted software development (GitHub Copilot, Claude, Codex).",
    akka_role: "Senior Developer (Consultant)",
    akka_date: "Jul 2021 – Apr 2022",
    akka_1: "Maintained and evolved embedded operating systems (C, shell script) for Siemens Gamesa wind-turbine control equipment.",
    akka_2: "Prepared the software and scripts deployed on this equipment for maintenance, data collection and software updates, designed to work at remote sites without internet access on both Linux- and Windows-based devices.",
    akka_3: "Diagnosed and resolved critical production incidents in wind-turbine control systems, including on-site interventions.",
    ineco_role: "Software Analyst / Developer",
    ineco_date: "Jan 2021 – Jul 2021",
    ineco_1: "Migrated AENA's purchasing and control system from an obsolete legacy codebase to modern .NET and built new features with .NET and Angular.",
    esvenca_roles: "Head of Software Development (Information Systems) · Senior Analyst-Programmer",
    esvenca_dates: "Aug 2014 – Apr 2016 · Oct 2012 – Jul 2014",
    esvenca_1: "Joined as Senior Analyst-Programmer and was promoted to head of the in-house development department, leading up to 15 people (developers and project planners) building production and administrative software, plus integrations with SAP and other platforms.",
    esvenca_2: "Operations Log: offline-first portable app used by field engineers at wells and remote sites to record production and maintenance data; it synchronized continuously with a central repository whenever connectivity was available, keeping results current.",
    esvenca_3: "Performance evaluation platform: tailored assessments by engineering level and discipline plus administrative areas (HR, accounting), 800+ tests per year, generating performance reports that fed promotion decisions.",
    esvenca_4: "Business Intelligence platform consolidating company-wide data into studies, reports and dashboards, giving management an up-to-date view of the business.",
    esvenca_5: "Worked directly with senior management, translating business needs and ideas into measurable, easy-to-use tools for decision-making.",
    earlier_title: "Earlier experience",
    earlier_apara: "<strong>APARA</strong> · Software Engineer",
    earlier_apara_date: "Feb 2020 – Nov 2020",
    earlier_minsait: "<strong>Minsait (Indra)</strong> · Senior Software Engineer; mentored junior developers",
    earlier_minsait_date: "Mar 2019 – Feb 2020",
    earlier_teamnet: "<strong>TEAMNET S.L.</strong> · Full-stack Developer",
    earlier_teamnet_date: "Jun 2018 – Feb 2019",
    earlier_soaint: "<strong>SOAINT</strong> · Technical Consultant; mentored developers new to programming",
    earlier_soaint_date: "Apr 2016 – Nov 2017",
    earlier_adamantio: "<strong>Adamantio, C.A.</strong> · Analyst, Developer &amp; Consultant",
    earlier_adamantio_date: "Apr 2011 – Sep 2012",
    earlier_styc: "<strong>Styc, C.A.</strong> · Programmer",
    earlier_styc_date: "Jun 2009 – Jun 2010",
    skills_title: "Core skills",
    skills_leadership: "<strong>Architecture &amp; leadership:</strong> Solution architecture · On-premise to AWS migrations · Secure multi-account AWS architecture · Performance-driven technology selection · Client negotiation · Team leadership (5–15 people) and mentoring",
    skills_cloud: "<strong>Cloud &amp; DevOps:</strong> AWS (Lambda, ECS, EC2, RDS, DynamoDB, S3, SQS, SNS, API Gateway, CloudWatch, VPC, IAM, multi-account) · Terraform (reusable modules) · CI/CD with GitHub Actions · Git/GitHub · Bash · Linux and Windows",
    skills_backend: "<strong>Development:</strong> .NET/C# (10+ years; enterprise, event-driven and distributed systems) · JavaScript · Python · C/C++ · Java · SQL",
    skills_ai: "<strong>AI-assisted engineering:</strong> GitHub Copilot, Claude, Codex, Ollama (local LLMs) · internal training sessions",
    education_title: "Education & languages",
    education_master: "<strong>Universidad Europea</strong> · Master's in Big Data (Computer Science)",
    education_degree: "<strong>Universidad de Oriente, Venezuela</strong> · Systems Engineering",
    languages: "<strong>Languages:</strong> Spanish: Native · English: Professional proficiency",
    certifications: "<strong>Certifications:</strong> AI certification, Big School (in progress)"
  };

  const textNodes = [...document.querySelectorAll("[data-i18n]")];
  const ariaNodes = [...document.querySelectorAll("[data-i18n-aria]")];
  const spanishText = new Map(textNodes.map((node) => [node, node.innerHTML]));
  const spanishAria = new Map(ariaNodes.map((node) => [node, node.getAttribute("aria-label")]));
  let language = "es";

  for (let i = 0; i < 48; i += 1) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.style.setProperty("--snow-x", `${Math.random() * 100}%`);
    flake.style.setProperty("--snow-size", `${2 + Math.random() * 3}px`);
    flake.style.setProperty("--snow-opacity", `${0.35 + Math.random() * 0.45}`);
    flake.style.setProperty("--snow-duration", `${8 + Math.random() * 12}s`);
    flake.style.setProperty("--snow-delay", `${-Math.random() * 20}s`);
    flake.style.setProperty("--snow-drift", `${-40 + Math.random() * 80}px`);
    snowLayer.append(flake);
  }

  function applyLanguage(next) {
    const english = next === "en";
    textNodes.forEach((node) => {
      node.innerHTML = english ? translations[node.dataset.i18n] : spanishText.get(node);
    });
    ariaNodes.forEach((node) => {
      node.setAttribute("aria-label", english ? translations[node.dataset.i18nAria] : spanishAria.get(node));
    });
    document.documentElement.lang = next;
    document.title = english ? "Ernesto Jimenez | Resume" : "Ernesto Jimenez | CV";
    document.querySelector('meta[name="description"]').content = english ? translations.meta_description : "CV de Ernesto Jimenez: arquitecto de soluciones AWS y .NET, líder técnico y asesor tecnológico.";
    langBtn.textContent = english ? "ES" : "EN";
    langBtn.setAttribute("aria-label", english ? "Cambiar a español" : "Switch to English");
    language = next;
  }

  langBtn.addEventListener("click", () => applyLanguage(language === "es" ? "en" : "es"));
  exportBtn.addEventListener("click", () => window.print());
});
