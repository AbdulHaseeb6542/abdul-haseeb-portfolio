import ContactForm from "./contact-form";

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
        <nav><a href="#about">About</a><a href="#expertise">Expertise</a><a href="#work">Client work</a><a href="#independent">Consulting</a><a href="#contact" className="nav-cta">Let’s talk <ArrowUpRight size={15}/></a></nav>
      </header>

      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> SOLUTION ARCHITECTURE · BUSINESS TECHNOLOGY · AI</div>
          <h1>Turning complex<br/>business needs into<br/><em>connected solutions.</em></h1>
          <p className="hero-lead">I’m Abdul Haseeb — an independent Microsoft technology consultant and Solution Architect helping organisations in the UK, US, Australia and beyond design and deliver practical solutions across Dynamics 365, Power Platform, Azure and AI.</p>
          <div className="hero-actions"><a className="button button-primary" href="#work">Explore client work <ArrowUpRight size={17}/></a><a className="button button-quiet" href="/Abdul-Haseeb-CV.pdf" download>Download CV <ArrowDownRight size={17}/></a></div>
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

      <section className="section wrap" id="work"><div className="section-head"><p className="section-kicker">04 / SELECTED WORK</p><div><h2>Solutions built around<br/><em>real-world challenges.</em></h2><p className="section-desc">Selected client engagements and delivery experience across legal technology, enterprise field service, healthcare, finance and CRM modernisation.</p></div></div><div className="projects">{projects.map(p=><article className="project" key={p.n}><div className="project-number">{p.n}</div><div className="project-main"><div className="project-type">{p.type}</div><h3>{p.title}</h3><p>{p.desc}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div><ArrowUpRight className="project-arrow" size={20}/></article>)}</div></section>

      <section className="independent-section" id="independent"><div className="wrap section"><div className="section-head"><p className="section-kicker">05 / INDEPENDENT CONSULTING</p><div><h2>Senior thinking.<br/><em>Hands-on delivery.</em></h2><p className="section-desc">Available for direct client engagements, project-based delivery and ongoing remote consulting. I can join at discovery and architecture stage, take ownership of implementation, or support an existing Microsoft team.</p></div></div><div className="consulting-grid"><article><span>01 / ARCHITECTURE</span><h3>Solution design & technical direction</h3><p>Discovery workshops, requirements translation, solution blueprints, integration design, security considerations and delivery roadmaps.</p></article><article><span>02 / IMPLEMENTATION</span><h3>Build, integrate & automate</h3><p>Dynamics 365, Power Apps, Power Automate, Dataverse, Azure services, custom APIs and AI-enabled business workflows.</p></article><article><span>03 / DELIVERY PARTNERSHIP</span><h3>Extend your delivery team</h3><p>Flexible remote support for agencies, consultancies and end clients across the UK, US and Australia, with clear communication and practical handover.</p></article></div><p className="engagement-note">Engagements can be scoped as fixed-deliverable projects or ongoing consulting, depending on the business need.</p>
        <div className="engagement-examples">
          <div className="engagement-examples-heading">
            <span className="project-type">EXAMPLE PROJECT BRIEFS</span>
            <h3>Problems I can help your team solve.</h3>
            <p>These are illustrative service scenarios, not claims of completed client engagements. Each would be tailored to your systems, users and delivery goals.</p>
          </div>
          <div className="example-grid">
            <article className="example-card">
              <div className="example-meta"><span>UK · PROFESSIONAL SERVICES</span><span>01</span></div>
              <h4>Client and matter management modernisation</h4>
              <p>Design a connected Dynamics 365 and Power Platform solution for client intake, relationship data, matter workflows, document touchpoints and management reporting.</p>
              <div className="tags"><span>Dynamics 365</span><span>Dataverse</span><span>Power Automate</span><span>Integrations</span></div>
            </article>
            <article className="example-card">
              <div className="example-meta"><span>US · HEALTHCARE</span><span>02</span></div>
              <h4>Connected patient journey</h4>
              <p>Build an operational app experience linking patient dashboards, appointment scheduling and checkout steps with existing healthcare platforms through governed APIs.</p>
              <div className="tags"><span>Power Apps</span><span>Healthcare APIs</span><span>Workflow automation</span></div>
            </article>
            <article className="example-card">
              <div className="example-meta"><span>AUSTRALIA · FIELD OPERATIONS</span><span>03</span></div>
              <h4>Field service scheduling and visibility</h4>
              <p>Improve work order management, scheduling, mobile experiences and operational reporting using Dynamics 365 Field Service and connected business systems.</p>
              <div className="tags"><span>Field Service</span><span>Dataverse</span><span>Power Platform</span></div>
            </article>
            <article className="example-card">
              <div className="example-meta"><span>UK · FINANCIAL SERVICES</span><span>04</span></div>
              <h4>Customer onboarding and compliance workflow</h4>
              <p>Create a structured onboarding process with data capture, review stages, evidence tracking, notifications and audit-friendly status visibility.</p>
              <div className="tags"><span>Power Apps</span><span>Dataverse</span><span>Power Automate</span><span>Governance</span></div>
            </article>
            <article className="example-card">
              <div className="example-meta"><span>US · DISTRIBUTION</span><span>05</span></div>
              <h4>Order and inventory operations hub</h4>
              <p>Connect sales and operational teams with a model-driven app, approval workflows and integrations that reduce duplicate entry across order processes.</p>
              <div className="tags"><span>Model-Driven Apps</span><span>Business Central</span><span>APIs</span></div>
            </article>
            <article className="example-card">
              <div className="example-meta"><span>AUSTRALIA · PROFESSIONAL SERVICES</span><span>06</span></div>
              <h4>Automated document intake and processing</h4>
              <p>Use AI-assisted document extraction to classify incoming files, capture key fields, route exceptions for review and pass validated data to business systems.</p>
              <div className="tags"><span>AI Builder</span><span>Document processing</span><span>Power Automate</span></div>
            </article>
            <article className="example-card">
              <div className="example-meta"><span>UK · LEGAL TECHNOLOGY</span><span>07</span></div>
              <h4>Legal workflow and matter intelligence</h4>
              <p>Connect matter-related data, task workflows and AI-assisted information retrieval while maintaining clear permissions, traceability and human review.</p>
              <div className="tags"><span>Dataverse</span><span>Azure AI</span><span>Copilot</span><span>Security</span></div>
            </article>
            <article className="example-card">
              <div className="example-meta"><span>US · CUSTOMER EXPERIENCE</span><span>08</span></div>
              <h4>Customer service and contact centre uplift</h4>
              <p>Improve case handling with connected customer records, routing, knowledge workflows and voice or IVR integration across service channels.</p>
              <div className="tags"><span>Dynamics 365</span><span>Contact Center</span><span>Azure communications</span></div>
            </article>
            <article className="example-card">
              <div className="example-meta"><span>AUSTRALIA · CONSTRUCTION</span><span>09</span></div>
              <h4>Project approvals and site operations app</h4>
              <p>Deliver a mobile-friendly application for site updates, inspection records, approval requests and issue escalation with central reporting.</p>
              <div className="tags"><span>Canvas Apps</span><span>SharePoint</span><span>Power Automate</span></div>
            </article>
            <article className="example-card">
              <div className="example-meta"><span>UK · HUMAN RESOURCES</span><span>10</span></div>
              <h4>Employee service and onboarding portal</h4>
              <p>Create an employee-facing portal for onboarding tasks, requests, policy acknowledgements and manager approvals with role-based access.</p>
              <div className="tags"><span>Power Pages</span><span>Dataverse</span><span>Power Automate</span></div>
            </article>
            <article className="example-card">
              <div className="example-meta"><span>US · FINANCE OPERATIONS</span><span>11</span></div>
              <h4>Invoice capture and ERP posting automation</h4>
              <p>Automate invoice intake, extraction, validation and exception handling before creating finance records in an ERP system.</p>
              <div className="tags"><span>AI Builder</span><span>Business Central</span><span>Power Automate</span></div>
            </article>
            <article className="example-card">
              <div className="example-meta"><span>AUSTRALIA · MULTI-SITE BUSINESS</span><span>12</span></div>
              <h4>Multi-location booking and capacity management</h4>
              <p>Build a central booking experience with availability rules, location-specific resources, admin controls and reporting across multiple offices or sites.</p>
              <div className="tags"><span>Power Apps</span><span>SharePoint</span><span>Dataverse</span><span>Reporting</span></div>
            </article>
            <article className="example-card">
              <div className="example-meta"><span>UAE · REAL ESTATE & FACILITIES</span><span>13</span></div>
              <h4>Property and facilities service management</h4>
              <p>Design a service operations solution for property portfolios, covering tenant requests, maintenance work orders, contractor assignments, SLA tracking and management dashboards.</p>
              <div className="tags"><span>Dynamics 365</span><span>Power Apps</span><span>Power Automate</span><span>Power BI</span></div>
            </article>
            <article className="example-card">
              <div className="example-meta"><span>GCC · AUTOMOTIVE</span><span>14</span></div>
              <h4>Automotive dealership customer lifecycle</h4>
              <p>Connect lead management, test-drive bookings, vehicle sales follow-ups, service appointments and customer communications in a joined-up CRM experience.</p>
              <div className="tags"><span>Dynamics 365 Sales</span><span>Customer Service</span><span>Power Pages</span><span>Integrations</span></div>
            </article>
            <article className="example-card">
              <div className="example-meta"><span>UAE · GOLF CART OPERATIONS</span><span>15</span></div>
              <h4>Golf cart fleet, rental and maintenance management</h4>
              <p>Build an operational platform to manage golf cart inventory, reservations, customer handovers, battery and maintenance records, fleet availability and service history.</p>
              <div className="tags"><span>Power Apps</span><span>Dataverse</span><span>Power Automate</span><span>Maps & APIs</span></div>
            </article>
            <article className="example-card">
              <div className="example-meta"><span>GCC · AUTOMOTIVE AFTERSALES</span><span>16</span></div>
              <h4>Vehicle servicing and workshop workflow</h4>
              <p>Coordinate service bookings, vehicle check-in, technician work queues, parts requests, customer approvals and service completion notifications across workshop locations.</p>
              <div className="tags"><span>Dynamics 365</span><span>Field Service</span><span>Power Automate</span><span>Business Central</span></div>
            </article>
            <article className="example-card">
              <div className="example-meta"><span>GULF · HOSPITALITY & RESORTS</span><span>17</span></div>
              <h4>Resort mobility and guest transport operations</h4>
              <p>Manage guest transport requests, golf cart dispatch, driver allocation, route coordination, fleet status and maintenance checks for resorts and large hospitality sites.</p>
              <div className="tags"><span>Canvas Apps</span><span>Dataverse</span><span>Power BI</span><span>Azure Maps</span></div>
            </article>
            <article className="example-card">
              <div className="example-meta"><span>UAE · AUTOMOTIVE DISTRIBUTION</span><span>18</span></div>
              <h4>Vehicle parts inventory and dealer operations</h4>
              <p>Connect parts requests, stock visibility, dealer orders, approvals and fulfilment workflows to improve coordination between distributors, workshops and branches.</p>
              <div className="tags"><span>Business Central</span><span>Dataverse</span><span>Power Apps</span><span>API integration</span></div>
            </article>
          </div>
        </div>
      </div></section>

      <section className="experience-section" id="experience"><div className="wrap section"><div className="section-head"><p className="section-kicker">06 / EXPERIENCE</p><div><h2>Experience across<br/><em>the Microsoft ecosystem.</em></h2><p className="section-desc">Progressively broader responsibilities across development, consulting and system architecture.</p></div></div><div className="timeline"><div className="timeline-item"><span className="timeline-date">APR 2025 — PRESENT</span><div><h3>System Architect responsibilities · Orange7 AI Limited</h3><p>Working on SILKS, an AI-powered legal technology platform. Focus areas include system and backend architecture, Azure and Dataverse integrations, AI-enabled workflows, third-party legal/AML integrations and company compliance initiatives.</p></div></div><div className="timeline-item"><span className="timeline-date">AUG 2023 — MAR 2025</span><div><h3>Senior Associate, Techno-Functional Dynamics 365 & Power Platform · Prismware Technology</h3><p>Delivered Dynamics 365 and Power Platform projects, CRM migrations, AI Builder invoice automation and business application integrations.</p></div></div><div className="timeline-item"><span className="timeline-date">JUN 2022 — JUL 2023</span><div><h3>Software Engineer I & Power Apps Developer Intern · Imperium Dynamics</h3><p>Built Canvas Apps, Power Pages and CRM customisations, including office booking and healthcare application workflows.</p></div></div></div></div></section>

      <section className="section wrap" id="credentials"><div className="section-head"><p className="section-kicker">07 / CREDENTIALS</p><div><h2>Continuous learning.<br/><em>Recognised expertise.</em></h2><p className="section-desc">Microsoft certifications across agentic AI, solution architecture, development and platform fundamentals.</p></div></div><div className="cert-grid">{certifications.map(([code,title])=><div className="cert" key={code}><div className="cert-badge">MS</div><div><span>{code}</span><h3>{title}</h3></div><CheckCircle2 size={17}/></div>)}</div><div className="compliance-note"><ShieldCheck size={19}/><p><strong>Security & compliance:</strong> Contributed to company ISO/IEC 27001 certification, SOC 2 compliance activities and GDPR governance. Currently undertaking CQI and IRCA ISO/IEC 27001:2022 Lead Auditor training.</p></div></section>

      <section className="contact-section" id="contact"><div className="wrap"><div className="contact-heading"><p className="section-kicker">08 / CONTACT</p><h2>Have a challenge<br/>worth <em>solving?</em></h2><p className="contact-lead">Tell me what you’re building, what needs fixing or where you need an experienced Microsoft technology partner. I’ll get back to you by email.</p></div><div className="contact-layout"><div className="contact-panel"><span className="panel-label">DIRECT CONTACT</span><a className="contact-link" href="mailto:abdulhaseeb6540@gmail.com"><Mail size={18}/> abdulhaseeb6540@gmail.com <ArrowUpRight size={16}/></a><a className="contact-link" href="tel:+923322619969"><Phone size={18}/> +92 332 261 9969 <ArrowUpRight size={16}/></a><a className="contact-link" href="https://www.linkedin.com/in/abdul-haseeb-4052ba200/" target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn profile <ArrowUpRight size={16}/></a><a className="contact-link" href="https://github.com/AbdulHaseeb6542" target="_blank" rel="noreferrer"><Github size={18}/> GitHub profile <ArrowUpRight size={16}/></a><div className="contact-foot">Remote consulting · Project-based delivery · Long-term partnerships</div></div><ContactForm /></div></div></section>
      <footer className="footer wrap"><a className="brand" href="#home"><span className="brand-mark">AH</span><span>ABDUL HASEEB<small>MICROSOFT SOLUTION ARCHITECT</small></span></a><span>© {new Date().getFullYear()} Abdul Haseeb. Built with purpose.</span><a href="#home">BACK TO TOP ↑</a></footer>
    </main>
  );
}
