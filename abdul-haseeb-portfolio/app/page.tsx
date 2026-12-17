import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BrainCircuit, BriefcaseBusiness,
  Building2, CheckCircle2, Cloud, Code2, Database, ExternalLink, Github,
  Linkedin, Mail, MapPin, Network, Phone, ShieldCheck, Workflow, Menu
} from "lucide-react";

const expertise = [
  { icon: Database, title: "Dynamics 365 & Dataverse", text: "Sales, Customer Engagement, Field Service, Contact Center, Dataverse design, plugins and Web API." },
  { icon: Workflow, title: "Power Platform", text: "Canvas Apps, Model-Driven Apps, Power Pages, Power Automate and enterprise workflow automation." },
  { icon: Cloud, title: "Azure & Integrations", text: "Azure Functions, Logic Apps, API Management, Key Vault and secure third-party integrations." },
  { icon: BrainCircuit, title: "AI & Copilot", text: "Azure AI Foundry, Copilot Studio, AI Builder and agentic AI-enabled business workflows." },
  { icon: Code2, title: "Custom Development", text: "C#/.NET plugins, JavaScript, custom APIs, REST integrations and backend services." },
  { icon: ShieldCheck, title: "Architecture & Governance", text: "System design, ALM, deployments, ISO 27001, SOC 2 and GDPR compliance activities." },
];

const projects = [
  { n:"01", type:"LEGAL TECHNOLOGY · SYSTEM ARCHITECTURE", title:"SILKS — AI-powered legal platform", desc:"Contributing to system architecture and delivery for a legal technology platform, including backend services, Dataverse, Azure capabilities and integrations with legal and AML/KYC providers.", tags:["Azure","Dataverse","AI integrations","APIs"] },
  { n:"02", type:"ENTERPRISE · FIELD SERVICE", title:"BHP Group — Dynamics 365 Field Service", desc:"Worked on Dynamics 365 Field Service integration and application customisation to support enterprise field-service requirements.", tags:["Dynamics 365","Field Service","Integration"] },
  { n:"03", type:"HEALTHCARE · CANVAS APP", title:"Patient journey with athenahealth", desc:"Integrated athenahealth with a Canvas App workflow covering the patient dashboard, appointment scheduling and patient checkout.", tags:["Canvas Apps","athenahealth","Healthcare"] },
  { n:"04", type:"FINANCE · AI AUTOMATION", title:"American Vision Group — Invoice automation", desc:"Built an AI Builder workflow to process emailed PDF invoices, match vendors and create purchase invoices in Business Central for posting to the General Ledger.", tags:["AI Builder","Power Automate","Business Central"] },
  { n:"05", type:"CRM · DATA MIGRATION", title:"CRM migrations to Dynamics 365 Sales", desc:"Worked on five CRM migrations into Dynamics 365 Sales, including Salesforce, monday.com and other CRM platforms, covering mapping and transformation activities.", tags:["Dynamics 365 Sales","Migration","Data mapping"] },
  { n:"06", type:"CONTACT CENTRE · COMMUNICATIONS", title:"Dynamics 365 Contact Center & IVR", desc:"Worked with Dynamics 365 Contact Center capabilities, Azure calling and Interactive Voice Response (IVR).", tags:["Contact Center","Azure calling","IVR"] },
];

const certifications = [
  ["AB-100","Agentic AI Business Solutions Architect Expert"],
  ["PL-600","Power Platform Solution Architect Expert"],
  ["PL-400","Power Platform Developer Associate"],
  ["PL-900","Power Platform Fundamentals"],
];

export default function Home() {
  return (
    <main>
      <div className="topline"><span className="availability"><i /> OPEN TO REMOTE OPPORTUNITIES</span><span>PAKISTAN <b>·</b> WORKING GLOBALLY</span></div>
      <header className="nav wrap">
        <a className="brand" href="#home"><span className="brand-mark">AH</span><span>ABDUL HASEEB<small>MICROSOFT SOLUTION ARCHITECT</small></span></a>
        <nav><a href="#about">About</a><a href="#expertise">Expertise</a><a href="#work">Projects</a><a href="#experience">Experience</a><a href="#contact" className="nav-cta">Let’s talk <ArrowUpRight size={15}/></a></nav>
      </header>

      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> SOLUTION ARCHITECTURE · BUSINESS TECHNOLOGY · AI</div>
          <h1>Turning complex<br/>business needs into<br/><em>connected solutions.</em></h1>
          <p className="hero-lead">I’m Abdul Haseeb — a Microsoft Solution Architect working across Dynamics 365, Power Platform, Azure and AI to design and deliver practical enterprise solutions.</p>
          <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={17}/></a><a className="button button-quiet" href="/Abdul-Haseeb-CV.pdf" download>Download CV <ArrowDownRight size={17}/></a></div>
          <div className="hero-meta"><span><MapPin size={14}/> Pakistan · Remote</span><span><CheckCircle2 size={14}/> 5+ years’ experience</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract architecture illustration">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/>
          <div className="core-card"><div className="core-top"><span>ARCHITECTURE / 001</span><span className="live-dot"/></div><div className="core-symbol"><Network size={56} strokeWidth={1.15}/></div><div className="core-name">Business systems,<br/><strong>intelligently connected.</strong></div><div className="core-foot"><span>DATA</span><span>INTEGRATION</span><span>AI</span></div></div>
          <div className="float-chip chip-a"><Database size={15}/> DATAVERSE</div><div className="float-chip chip-b"><BrainCircuit size={15}/> AZURE AI</div><div className="float-chip chip-c"><Cloud size={15}/> POWER PLATFORM</div>
          <div className="art-index">FIG 01 <span>CONNECTED ECOSYSTEM</span></div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-line"/></div>
      </section>

      <section className="intro-band"><div className="wrap intro-grid"><p className="section-kicker">01 / INTRODUCTION</p><div><h2>Technology should solve<br/>the <em>right problems.</em></h2><p className="intro-text">I bring together business understanding, hands-on engineering and architecture thinking — helping organisations modernise CRM, automate operations and adopt AI with purpose.</p></div><div className="stat"><strong>5+</strong><span>Years in technology<br/>and solution delivery</span></div><div className="stat"><strong>5</strong><span>CRM migrations<br/>into Dynamics 365 Sales</span></div></div></section>

      <section className="section wrap" id="about"><div className="section-head"><p className="section-kicker">02 / ABOUT</p><div><h2>Architecture mindset.<br/><em>Builder’s perspective.</em></h2><p className="section-desc">My work spans the full solution lifecycle — from understanding business requirements and shaping architecture to development, integrations, deployment and ongoing improvement.</p></div></div><div className="about-details"><div className="about-note"><span className="note-number">A.</span><div><h3>Business-first thinking</h3><p>Translate operational challenges into maintainable digital solutions that support real business outcomes.</p></div></div><div className="about-note"><span className="note-number">B.</span><div><h3>End-to-end delivery</h3><p>Work across apps, automation, data, APIs and Azure services rather than treating each component in isolation.</p></div></div><div className="about-note"><span className="note-number">C.</span><div><h3>Responsible AI adoption</h3><p>Explore AI-enabled workflows and agent experiences that connect with enterprise systems and business context.</p></div></div></div></section>

      <section className="expertise-section" id="expertise"><div className="wrap section"><div className="section-head"><p className="section-kicker">03 / CAPABILITIES</p><div><h2>Where I create<br/><em>technical value.</em></h2><p className="section-desc">A practical mix of Microsoft business applications, custom development, cloud integration and AI.</p></div></div><div className="expertise-grid">{expertise.map((item,i)=>{const Icon=item.icon;return <article className="expertise-card" key={item.title}><div className="card-index">0{i+1}</div><Icon size={23} strokeWidth={1.5}/><h3>{item.title}</h3><p>{item.text}</p></article>})}</div></div></section>

      <section className="section wrap" id="work"><div className="section-head"><p className="section-kicker">04 / SELECTED WORK</p><div><h2>Solutions built around<br/><em>real-world challenges.</em></h2><p className="section-desc">Selected project experience across legal technology, enterprise field service, healthcare, finance and CRM modernisation.</p></div></div><div className="projects">{projects.map(p=><article className="project" key={p.n}><div className="project-number">{p.n}</div><div className="project-main"><div className="project-type">{p.type}</div><h3>{p.title}</h3><p>{p.desc}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div><ArrowUpRight className="project-arrow" size={20}/></article>)}</div></section>

      <section className="experience-section" id="experience"><div className="wrap section"><div className="section-head"><p className="section-kicker">05 / EXPERIENCE</p><div><h2>Experience across<br/><em>the Microsoft ecosystem.</em></h2><p className="section-desc">Progressively broader responsibilities across development, consulting and system architecture.</p></div></div><div className="timeline"><div className="timeline-item"><span className="timeline-date">APR 2025 — PRESENT</span><div><h3>System Architect responsibilities · Orange7 AI Limited</h3><p>Working on SILKS, an AI-powered legal technology platform. Focus areas include system and backend architecture, Azure and Dataverse integrations, AI-enabled workflows, third-party legal/AML integrations and company compliance initiatives.</p></div></div><div className="timeline-item"><span className="timeline-date">AUG 2023 — MAR 2025</span><div><h3>Senior Associate, Techno-Functional Dynamics 365 & Power Platform · Prismware Technology</h3><p>Delivered Dynamics 365 and Power Platform projects, CRM migrations, AI Builder invoice automation and business application integrations.</p></div></div><div className="timeline-item"><span className="timeline-date">JUN 2022 — JUL 2023</span><div><h3>Software Engineer I & Power Apps Developer Intern · Imperium Dynamics</h3><p>Built Canvas Apps, Power Pages and CRM customisations, including office booking and healthcare application workflows.</p></div></div></div></div></section>

      <section className="section wrap" id="credentials"><div className="section-head"><p className="section-kicker">06 / CREDENTIALS</p><div><h2>Continuous learning.<br/><em>Recognised expertise.</em></h2><p className="section-desc">Microsoft certifications across agentic AI, solution architecture, development and platform fundamentals.</p></div></div><div className="cert-grid">{certifications.map(([code,title])=><div className="cert" key={code}><div className="cert-badge">MS</div><div><span>{code}</span><h3>{title}</h3></div><CheckCircle2 size={17}/></div>)}</div><div className="compliance-note"><ShieldCheck size={19}/><p><strong>Security & compliance:</strong> Contributed to company ISO/IEC 27001 certification, SOC 2 compliance activities and GDPR governance. Currently undertaking CQI and IRCA ISO/IEC 27001:2022 Lead Auditor training.</p></div></section>

      <section className="contact-section" id="contact"><div className="wrap contact-wrap"><div><p className="section-kicker">07 / CONTACT</p><h2>Have a challenge<br/>worth <em>solving?</em></h2><p className="contact-lead">I’m open to discussing solution architecture, Dynamics 365, Power Platform, Azure AI and consulting opportunities.</p></div><div className="contact-panel"><span className="panel-label">START A CONVERSATION</span><a className="contact-link" href="mailto:abdulhaseeb6540@gmail.com"><Mail size={18}/> abdulhaseeb6540@gmail.com <ArrowUpRight size={16}/></a><a className="contact-link" href="tel:+923322619969"><Phone size={18}/> +92 332 261 9969 <ArrowUpRight size={16}/></a><a className="contact-link" href="https://www.linkedin.com/in/abdul-haseeb-4052ba200/" target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn profile <ArrowUpRight size={16}/></a><a className="contact-link" href="https://github.com/" target="_blank" rel="noreferrer"><Github size={18}/> GitHub <ArrowUpRight size={16}/></a><div className="contact-foot">Usually happy to connect with recruiters, clients and technology teams.</div></div></div></section>
      <footer className="footer wrap"><a className="brand" href="#home"><span className="brand-mark">AH</span><span>ABDUL HASEEB<small>MICROSOFT SOLUTION ARCHITECT</small></span></a><span>© {new Date().getFullYear()} Abdul Haseeb. Built with purpose.</span><a href="#home">BACK TO TOP ↑</a></footer>
    </main>
  );
}
