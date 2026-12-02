import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  X,
  Globe2,
  BriefcaseBusiness,
  GraduationCap,
  Award,
  Languages,
  MonitorSmartphone,
  Zap,
  Workflow,
  CheckCircle2,
} from "lucide-react";

type Lang = "en" | "de";

const copy: Record<
  Lang,
  {
    nav: string[];
    available: string;
    role: string;
    intro: string;
    lead: string;
    contact: string;
    resume: string;
    based: string;
    aboutTag: string;
    aboutTitle: string;
    aboutText: string;
    facts: string[][];
    skillsTag: string;
    skillsTitle: string;
    skillsText: string;
    groups: { title: string; items: string[] }[];
    strengths: [string, string][];
    expTag: string;
    expTitle: string;
    jobs: {
      role: string;
      company: string;
      date: string;
      place: string;
      bullets: string[];
    }[];
    eduTag: string;
    eduTitle: string;
    education: {
      name: string;
      school: string;
      date: string;
      place: string;
      detail: string;
    }[];
    certTag: string;
    certTitle: string;
    certs: string[];
    langTag: string;
    langTitle: string;
    languages: [string, string][];
    contactTag: string;
    contactTitle: string;
    contactText: string;
    email: string;
    footer: string;
  }
> = {
  en: {
    nav: ["About", "Skills", "Experience", "Education", "Contact"],
    available: "Open to Fullstack opportunities",
    role: "Frontend Developer",
    intro: "I build thoughtful, responsive digital experiences.",
    lead: "Frontend developer with 4+ years of professional experience creating scalable web applications with React, Angular and TypeScript. I care about clean code, performance and interfaces that work beautifully across devices.",
    contact: "Get in touch",
    resume: "Explore my experience",
    based: "Based in Nürnberg, Germany",
    aboutTag: "A little about me",
    aboutTitle: "Turning ideas into useful interfaces.",
    aboutText:
      "I enjoy working at the intersection of design and technology: translating requirements into accessible, maintainable and reliable user experiences. I collaborate closely with backend developers, designers and product owners in Agile teams.",
    facts: [
      ["4+ years", "Frontend development"],
      ["React & Angular", "Modern UI frameworks"],
      ["Agile / Scrum", "Collaborative delivery"],
    ],
    skillsTag: "What I work with",
    skillsTitle: "Tools & technologies",
    skillsText:
      "A practical toolkit for building, testing and shipping modern web applications.",
    groups: [
      {
        title: "Frontend",
        items: [
          "React",
          "Angular",
          "TypeScript",
          "JavaScript (ES6+)",
          "HTML5",
          "CSS3",
          "Sass",
        ],
      },
      {
        title: "Backend & data",
        items: [
          "Java",
          "Node.js",
          "Spring MVC",
          "Spring Boot",
          "SQL",
          "PostgreSQL",
          "MongoDB",
          "NoSQL",
        ],
      },
      {
        title: "Tools & ways of working",
        items: [
          "Git",
          "Jira",
          "Confluence",
          "Postman",
          "Figma",
          "VS Code",
          "Agile",
          "Scrum",
          "CI/CD",
        ],
      },
    ],
    strengths: [
      [
        "Responsive development",
        "Mobile-first layouts and consistent experiences across screen sizes.",
      ],
      [
        "API integration",
        "Connecting frontend applications to REST APIs and backend services.",
      ],
      [
        "Performance & quality",
        "Efficient data fetching, caching strategies and maintainable code.",
      ],
      [
        "Team collaboration",
        "Clear communication, documentation and structured Git workflows.",
      ],
    ],
    expTag: "Career path",
    expTitle: "Professional experience",
    jobs: [
      {
        role: "Frontend Developer",
        company: "EL2 Beratungsgesellschaft mbH",
        date: "Sep 2021 — Feb 2026",
        place: "Munich, Germany",
        bullets: [
          "Designed and developed scalable frontend applications using React, Angular and TypeScript.",
          "Built mobile-first, responsive interfaces for consistent experiences across devices.",
          "Integrated REST APIs and improved data-fetching strategies with efficient caching to reduce unnecessary requests.",
          "Introduced code quality standards and structured Git workflows to reduce defects and keep practices consistent.",
          "Used Jira for sprint planning and defect tracking; maintained technical documentation in Confluence.",
          "Worked in Agile/Scrum ceremonies and collaborated with backend developers, designers and product owners.",
        ],
      },
      {
        role: "Test Engineer",
        company: "Elluminati Inc.",
        date: "Apr 2016 — Sep 2017",
        place: "Rajkot, India",
        bullets: [
          "Created and executed test cases for web and mobile applications, identifying and documenting defects before release.",
          "Worked with development and QA teams to maintain software quality and improve application reliability.",
          "Established systematic defect tracking and documentation practices to support issue resolution.",
          "Built a foundation in SDLC processes and quality assurance methodologies.",
        ],
      },
    ],
    eduTag: "Learning & growth",
    eduTitle: "Education & training",
    education: [
      {
        name: "Full Stack Web & App Development Bootcamp",
        school: "WBS Coding School",
        date: "Mar 2021 — Jul 2021",
        place: "Germany",
        detail:
          "Intensive training in JavaScript, TypeScript, React, Node.js, SQL and MongoDB, with modern frontend and backend practices.",
      },
      {
        name: "Java Development Training",
        school: "TOPS Technologies Pvt. Ltd.",
        date: "Oct 2017 — Jan 2018",
        place: "India",
        detail:
          "Core Java, object-oriented programming, collections, exception handling, multithreading, SQL/JDBC and web technologies.",
      },
      {
        name: "Bachelor of Engineering — Information Technology",
        school: "Gujarat Technological University",
        date: "Jun 2009 — May 2013",
        place: "India",
        detail:
          "Foundation in computer science, algorithms and software engineering principles.",
      },
    ],
    certTag: "Credentials",
    certTitle: "Certifications",
    certs: [
      "Scrum Foundation Professional Certificate (SFPC)",
      "Oracle Certified Associate — Java SE 8",
    ],
    langTag: "Communication",
    langTitle: "Languages",
    languages: [
      ["English", "Fluent"],
      ["German", "B2"],
      ["Hindi", "Fluent"],
      ["Gujarati", "Native"],
    ],
    contactTag: "Let’s connect",
    contactTitle: "Have a project or opportunity in mind?",
    contactText:
      "I’d be happy to hear from you. Reach out by email or connect with me on LinkedIn or GitHub.",
    email: "Send me an email",
    footer: "Designed & built with React and TypeScript.",
  },
  de: {
    nav: ["Über mich", "Kenntnisse", "Erfahrung", "Ausbildung", "Kontakt"],
    available: "Offen für neue Fullstack-Möglichkeiten",
    role: "Frontend-Entwicklerin",
    intro: "Ich entwickle durchdachte und responsive digitale Erlebnisse.",
    lead: "Frontend-Entwicklerin mit mehr als 4 Jahren Berufserfahrung in der Entwicklung skalierbarer Webanwendungen mit React, Angular und TypeScript. Mein Fokus liegt auf sauberem Code, Performance und benutzerfreundlichen Oberflächen für alle Geräte.",
    contact: "Kontakt aufnehmen",
    resume: "Berufserfahrung ansehen",
    based: "Standort: Nürnberg, Deutschland",
    aboutTag: "Über mich",
    aboutTitle: "Aus Ideen werden intuitive Oberflächen.",
    aboutText:
      "Ich arbeite gerne an der Schnittstelle zwischen Design und Technologie. Dabei setze ich Anforderungen in barrierearme, wartbare und zuverlässige Benutzererlebnisse um. Ich arbeite eng mit Backend-Entwicklern, Designern und Product Ownern in agilen Teams zusammen.",
    facts: [
      ["4+ Jahre", "Frontend-Entwicklung"],
      ["React & Angular", "Moderne UI-Frameworks"],
      ["Agile / Scrum", "Zusammenarbeit im Team"],
    ],
    skillsTag: "Mein Werkzeugkasten",
    skillsTitle: "Technologien & Tools",
    skillsText:
      "Technologien und Methoden für die Entwicklung, das Testen und die Bereitstellung moderner Webanwendungen.",
    groups: [
      {
        title: "Frontend",
        items: [
          "React",
          "Angular",
          "TypeScript",
          "JavaScript (ES6+)",
          "HTML5",
          "CSS3",
          "Sass",
        ],
      },
      {
        title: "Backend & Datenbanken",
        items: [
          "Java",
          "Node.js",
          "Spring MVC",
          "Spring Boot",
          "SQL",
          "PostgreSQL",
          "MongoDB",
          "NoSQL",
        ],
      },
      {
        title: "Tools & Methoden",
        items: [
          "Git",
          "Jira",
          "Confluence",
          "Postman",
          "Figma",
          "VS Code",
          "Agile",
          "Scrum",
          "CI/CD",
        ],
      },
    ],
    strengths: [
      [
        "Responsive Entwicklung",
        "Mobile-First-Layouts und konsistente Darstellung auf verschiedenen Geräten.",
      ],
      [
        "API-Integration",
        "Anbindung von Frontend-Anwendungen an REST-APIs und Backend-Services.",
      ],
      [
        "Performance & Qualität",
        "Effizientes Datenladen, Caching-Strategien und wartbarer Code.",
      ],
      [
        "Teamarbeit",
        "Klare Kommunikation, Dokumentation und strukturierte Git-Workflows.",
      ],
    ],
    expTag: "Mein Werdegang",
    expTitle: "Berufserfahrung",
    jobs: [
      {
        role: "Frontend-Entwicklerin",
        company: "EL2 Beratungsgesellschaft mbH",
        date: "Sep. 2021 — Feb. 2026",
        place: "München, Deutschland",
        bullets: [
          "Konzeption und Entwicklung skalierbarer Frontend-Anwendungen mit React, Angular und TypeScript.",
          "Entwicklung responsiver Mobile-First-Oberflächen für eine konsistente Nutzung auf verschiedenen Geräten.",
          "Integration von REST-APIs und Optimierung des Datenabrufs durch effiziente Caching-Strategien.",
          "Einführung von Code-Qualitätsstandards und strukturierten Git-Workflows zur Reduzierung von Fehlern.",
          "Nutzung von Jira für Sprintplanung und Fehlerverfolgung sowie Pflege technischer Dokumentation in Confluence.",
          "Teilnahme an Agile-/Scrum-Meetings und enge Zusammenarbeit mit Backend-Entwicklern, Designern und Product Ownern.",
        ],
      },
      {
        role: "Test Engineer",
        company: "Elluminati Inc.",
        date: "Apr. 2016 — Sep. 2017",
        place: "Rajkot, Indien",
        bullets: [
          "Erstellung und Durchführung von Testfällen für Web- und Mobile-Anwendungen sowie Dokumentation von Fehlern vor Releases.",
          "Zusammenarbeit mit Entwicklungs- und QA-Teams zur Sicherstellung der Softwarequalität und Zuverlässigkeit.",
          "Einführung strukturierter Fehlerverfolgungs- und Dokumentationsprozesse zur Unterstützung der Fehlerbehebung.",
          "Aufbau grundlegender Kenntnisse in SDLC-Prozessen und Qualitätssicherungsmethoden.",
        ],
      },
    ],
    eduTag: "Lernen & Entwicklung",
    eduTitle: "Ausbildung & Weiterbildung",
    education: [
      {
        name: "Full-Stack-Web- & App-Development-Bootcamp",
        school: "WBS Coding School",
        date: "März 2021 — Juli 2021",
        place: "Deutschland",
        detail:
          "Intensive Weiterbildung in JavaScript, TypeScript, React, Node.js, SQL und MongoDB sowie modernen Frontend- und Backend-Praktiken.",
      },
      {
        name: "Java-Entwicklung — Weiterbildung",
        school: "TOPS Technologies Pvt. Ltd.",
        date: "Okt. 2017 — Jan. 2018",
        place: "Indien",
        detail:
          "Core Java, objektorientierte Programmierung, Collections, Exception Handling, Multithreading, SQL/JDBC und Webtechnologien.",
      },
      {
        name: "Bachelor of Engineering — Informationstechnologie",
        school: "Gujarat Technological University",
        date: "Juni 2009 — Mai 2013",
        place: "Indien",
        detail:
          "Grundlagen der Informatik, Algorithmen und Software-Engineering-Prinzipien.",
      },
    ],
    certTag: "Nachweise",
    certTitle: "Zertifizierungen",
    certs: [
      "Scrum Foundation Professional Certificate (SFPC)",
      "Oracle Certified Associate — Java SE 8",
    ],
    langTag: "Kommunikation",
    langTitle: "Sprachen",
    languages: [
      ["Englisch", "Fließend"],
      ["Deutsch", "B2"],
      ["Hindi", "Fließend"],
      ["Gujarati", "Muttersprache"],
    ],
    contactTag: "In Kontakt kommen",
    contactTitle: "Sie haben ein Projekt oder eine passende Gelegenheit?",
    contactText:
      "Ich freue mich, von Ihnen zu hören. Schreiben Sie mir eine E-Mail oder vernetzen Sie sich mit mir auf LinkedIn oder GitHub.",
    email: "E-Mail schreiben",
    footer: "Entwickelt mit React und TypeScript.",
  },
};

function App() {
  const [lang, setLang] = useState<Lang>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[lang];
  const ids = ["about", "skills", "experience", "education", "contact"];
  const nav = (label: string, id: string) => (
    <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
      {label}
    </a>
  );

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Utsaviben Kathiriya home">
          <span>UK</span>
          <b>Utsaviben Kathiriya</b>
        </a>
        <nav className="desktop-nav">
          {t.nav.map((item, i) => nav(item, ids[i]))}
        </nav>
        <div className="top-actions">
          <button
            className="language-toggle"
            onClick={() => setLang(lang === "en" ? "de" : "en")}
            aria-label="Switch language"
          >
            <Globe2 size={16} /> {lang === "en" ? "DE" : "EN"}
          </button>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && (
          <nav className="mobile-nav">
            {t.nav.map((item, i) => nav(item, ids[i]))}
          </nav>
        )}
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="pulse" />
              {t.available}
            </div>
            <p className="eyebrow">HELLO, I'M</p>
            <h1>
              Utsaviben
              <br />
              <em>Kathiriya.</em>
            </h1>
            <h2>
              {t.role} <span className="role-divider">/</span> React · Angular ·
              TypeScript
            </h2>
            <p className="hero-intro">{t.intro}</p>
            <p className="hero-lead">{t.lead}</p>
            <div className="hero-buttons">
              <a className="button button-primary" href="#contact">
                {t.contact} <ArrowUpRight size={17} />
              </a>
              <a className="button button-ghost" href="#experience">
                {t.resume} <ArrowDown size={16} />
              </a>
            </div>
            <div className="location">
              <MapPin size={15} />
              {t.based}
            </div>
          </div>
          <div
            className="hero-art"
            aria-label="Decorative frontend code illustration"
          >
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="code-card">
              <div className="code-head">
                <span />
                <span />
                <span />
                <small>developer.tsx</small>
              </div>
              <div className="code-lines">
                <p>
                  <i>01</i>
                  <span className="purple">const</span> <b>developer</b> = {"{"}
                </p>
                <p>
                  <i>02</i>&nbsp; name: <strong>"Utsaviben"</strong>,
                </p>
                <p>
                  <i>03</i>&nbsp; role: <strong>"Frontend Dev"</strong>,
                </p>
                <p>
                  <i>04</i>&nbsp; skills: [
                </p>
                <p>
                  <i>05</i>&nbsp;&nbsp; <span className="green">"React"</span>,{" "}
                  <span className="green">"Angular"</span>,
                </p>
                <p>
                  <i>06</i>&nbsp;&nbsp;{" "}
                  <span className="green">"TypeScript"</span>
                </p>
                <p>
                  <i>07</i>&nbsp; ],
                </p>
                <p>
                  <i>08</i>&nbsp; passion:{" "}
                  <span className="orange">"building for people"</span>
                </p>
                <p>
                  <i>09</i>
                  {"}"};
                </p>
              </div>
              <div className="code-foot">
                <span className="live-dot" /> Ready to build something great
              </div>
            </div>
            <div className="float-chip chip-react">
              <Code2 size={17} /> React
            </div>
            <div className="float-chip chip-ts">TS</div>
            <div className="float-chip chip-ui">
              <MonitorSmartphone size={17} /> Responsive UI
            </div>
            <div className="art-glow" />
          </div>
          <a className="scroll-cue" href="#about">
            <span /> SCROLL TO EXPLORE
          </a>
        </section>

        <section className="section-wrap section-block" id="about">
          <div className="section-heading">
            <p className="eyebrow">{t.aboutTag}</p>
            <h2>{t.aboutTitle}</h2>
          </div>
          <div className="about-grid">
            <p className="about-text">{t.aboutText}</p>
            <div className="fact-grid">
              {t.facts.map(([big, small]) => (
                <div className="fact" key={big}>
                  <strong>{big}</strong>
                  <span>{small}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-block section-tinted" id="skills">
          <div className="section-wrap">
            <div className="section-heading">
              <p className="eyebrow">{t.skillsTag}</p>
              <h2>{t.skillsTitle}</h2>
              <p className="section-description">{t.skillsText}</p>
            </div>
            <div className="skills-grid">
              {t.groups.map((group, i) => (
                <article className="skill-card" key={group.title}>
                  <div className="skill-icon">
                    {i === 0 ? <Code2 /> : i === 1 ? <Workflow /> : <Zap />}
                  </div>
                  <h3>{group.title}</h3>
                  <div className="tags">
                    {group.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <div className="strength-grid">
              {t.strengths.map(([title, detail], i) => (
                <div className="strength" key={title}>
                  <span className="strength-number">0{i + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="experience">
          <div className="section-heading">
            <p className="eyebrow">{t.expTag}</p>
            <h2>{t.expTitle}</h2>
          </div>
          <div className="timeline">
            {t.jobs.map((job, i) => (
              <article className="timeline-item" key={job.company}>
                <div className="timeline-marker">
                  {i === 0 ? (
                    <BriefcaseBusiness size={17} />
                  ) : (
                    <CheckCircle2 size={17} />
                  )}
                </div>
                <div className="job-card">
                  <div className="job-top">
                    <div>
                      <h3>{job.role}</h3>
                      <h4>{job.company}</h4>
                    </div>
                    <span className="date-pill">{job.date}</span>
                  </div>
                  <p className="job-place">
                    <MapPin size={14} />
                    {job.place}
                  </p>
                  <ul>
                    {job.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block section-tinted" id="education">
          <div className="section-wrap">
            <div className="section-heading">
              <p className="eyebrow">{t.eduTag}</p>
              <h2>{t.eduTitle}</h2>
            </div>
            <div className="education-grid">
              {t.education.map((item, i) => (
                <article className="education-card" key={item.school}>
                  <div className="education-icon">
                    {i === 2 ? <GraduationCap /> : <Award />}
                  </div>
                  <span className="education-date">{item.date}</span>
                  <h3>{item.name}</h3>
                  <h4>{item.school}</h4>
                  <p className="education-place">{item.place}</p>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
            <div className="credentials-grid">
              <div className="credential-panel">
                <div className="mini-heading">
                  <Award size={18} />
                  <h3>{t.certTitle}</h3>
                </div>
                {t.certs.map((cert) => (
                  <p className="credential-row" key={cert}>
                    <CheckCircle2 size={16} />
                    {cert}
                  </p>
                ))}
              </div>
              <div className="credential-panel">
                <div className="mini-heading">
                  <Languages size={18} />
                  <h3>{t.langTitle}</h3>
                </div>
                <div className="language-list">
                  {t.languages.map(([name, level]) => (
                    <div key={name}>
                      <span>{name}</span>
                      <b>{level}</b>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div>
              <p className="eyebrow">{t.contactTag}</p>
              <h2>{t.contactTitle}</h2>
              <p>{t.contactText}</p>
            </div>
            <div className="contact-actions">
              <a
                className="button button-primary"
                href="https://mail.google.com/mail/?view=cm&fs=1&to=utsavikathiriya@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Mail size={17} />
                {t.email}
                <ArrowUpRight size={16} />
              </a>
              <div className="social-links">
                <a
                  href="https://www.linkedin.com/in/utsaviben-kathiriya/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin size={18} /> LinkedIn <ArrowUpRight size={14} />
                </a>
                <a
                  href="https://github.com/Utsavi009"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={18} /> GitHub <ArrowUpRight size={14} />
                </a>
              </div>
              <a
                className="email-address"
                href="https://mail.google.com/mail/?view=cm&fs=1&to=utsavikathiriya@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                utsavikathiriya@gmail.com
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="section-wrap">
          <a className="brand" href="#home">
            <span>UK</span>
            <b>Utsaviben Kathiriya</b>
          </a>
          <p>
            © {new Date().getFullYear()} Utsaviben Kathiriya. {t.footer}
          </p>
          <a href="#home" className="back-top">
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
