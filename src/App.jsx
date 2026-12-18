import React, { useState } from "react";
import {ArrowDown,ArrowUpRight,Mail,Menu,X,Code2,Layers,MapPin} from "lucide-react";
import portrait from "./assets/photo.png";

const skills = ["Python", "JavaScript", "React.js", "Django", "Django REST Framework", "HTML5", "CSS3", "MySQL", "REST APIs", "Git & GitHub"];
const projects = [
  { number: "01", name: "Smart Agriculture Assistance System", type: "Full Stack · Agriculture", desc: "An agricultural guidance application covering crop varieties, disease and pest information, and cultivation support.", stack: ["React.js", "Django", "MySQL"], note: "In development" },
  { number: "02", name: "CodeGuard AI", type: "AI · Code Quality Platform", desc: "An intelligent code quality and bug-detection platform designed to analyze submitted code and help identify potential issues.", stack: ["Python", "React.js", "Django REST API", "SQL"], note: "Group project" },
  { number: "03", name: "E-Commerce Shopping Application", type: "Full Stack · Web Application", desc: "An online shopping application concept with product browsing, product details and shopping functionality.", stack: ["Python", "Django", "React.js", "MySQL"], note: "Academic project" },
  { number: "04", name: "COVID-19 Information Classification", type: "Java · JSP · Servlet ", desc: "Categorizing the Propagation of Situational Information About the COVID-19 Epidemic.", stack: ["Python", "MySQL"], note: "Academic project" }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const email = "ajay.arram37@gmail.com"; // Replace with your actual email.
  const github = "https://github.com/Ajay-Arram"; // Replace with your GitHub profile URL.
  const linkedin = "https://www.linkedin.com/"; // Replace with your LinkedIn profile URL.

  return <main>
    <section className="hero" id="home">
      <div className="hero-noise" />
      <nav className="nav wrap">
        <a className="brand" href="#home" onClick={closeMenu}>AA<span>.</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {[["About","#about"],["Skills","#skills"],["Projects","#projects"],["Contact","#contact"]].map(([label, href]) =>
            <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
        </div>
      </nav>

      <div className="hero-content wrap">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line"/> AVAILABLE FOR ENTRY-LEVEL OPPORTUNITIES</p>
          <p className="hero-kicker">Hello, I'm</p>
          <h1>Ajay<br/><em>Arram.</em></h1>
          <h2>Python Full Stack Developer</h2>
          <p className="hero-description">I build practical web applications with Python, Django and React. A Computer Science graduate who enjoys turning ideas into useful digital experiences.</p>
          <div className="hero-actions">
            <a className="button button-light" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="text-link" href="#contact">Get in touch <ArrowDown size={15}/></a>
          </div>
          <div className="hero-meta"><span><MapPin size={14}/> India</span><span className="meta-dot"/> <span>B.Tech CSE · 2026</span></div>
        </div>
        <div className="hero-visual">
          <div className="portrait-halo"/>
          <div className="portrait-frame"><img src={portrait} alt="Ajay Arram" /></div>
          <div className="portrait-caption"><span className="caption-mark">✳</span><span>Curious mind.<br/>Practical builder.</span></div>
          <div className="vertical-label">PORTFOLIO — 2026</div>
        </div>
      </div>
      <div className="hero-bottom wrap"><span>SCROLL TO EXPLORE</span><span className="scroll-line"/></div>
      <div className="hero-watermark">PORTFOLIO</div>
    </section>

    <section className="intro-section section-pad" id="about">
      <div className="wrap intro-grid">
        <div><p className="section-index">01 / ABOUT ME</p><h2 className="section-heading">Building with<br/><em>purpose.</em></h2></div>
        <div className="intro-text"><p className="lead">I'm Ajay, a Computer Science and Engineering graduate with a strong interest in Python full-stack development.</p><p>I enjoy learning how frontend interfaces connect with backend logic and databases. I'm currently strengthening my practical development skills by building projects and exploring technologies used to create reliable web applications.</p><div className="education-card"><span className="edu-icon"><Layers size={20}/></span><div><strong>B.Tech — Computer Science & Engineering</strong><span>Vivekananda Institute of Technology and Science · JNTUH</span><span>2022 – 2026 &nbsp;·&nbsp; CGPA 7.42 / 10</span></div></div></div>
      </div>
    </section>

    <section className="skills-section section-pad" id="skills">
      <div className="wrap">
        <div className="section-top"><div><p className="section-index">02 / TOOLKIT</p><h2 className="section-heading">My technical<br/><em>foundation.</em></h2></div><p className="section-aside">Tools and technologies I have studied and used while learning to build full-stack applications.</p></div>
        <div className="skill-grid">{skills.map((skill, i) => <div className="skill-card" key={skill}><span className="skill-num">{String(i+1).padStart(2,"0")}</span><span>{skill}</span><ArrowUpRight size={16}/></div>)}</div>
        <div className="skill-foot"><Code2 size={18}/> Focused on learning through building, testing and improving.</div>
      </div>
    </section>

    <section className="projects-section section-pad" id="projects">
      <div className="wrap">
        <div className="section-top projects-top"><div><p className="section-index">03 / SELECTED WORK</p><h2 className="section-heading">Projects in<br/><em>progress.</em></h2></div><p className="section-aside">A selection of academic and team projects that reflect my interest in solving practical problems with software.</p></div>
        <div className="project-list">{projects.map((p) => <article className="project-row" key={p.number}>
          <span className="project-number">{p.number}</span><div className="project-main"><p className="project-type">{p.type}</p><h3>{p.name}</h3><p className="project-desc">{p.desc}</p><div className="tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div></div><span className="project-note">{p.note}</span>
        </article>)}</div>
      </div>
    </section>

    <section className="contact-section section-pad" id="contact">
      <div className="wrap contact-wrap"><p className="section-index">04 / CONTACT</p><p className="contact-kicker">Have an opportunity or idea?</p><h2>Let's make<br/><em>something useful.</em></h2><a className="contact-email" href={`mailto:${email}`}>{email} <ArrowUpRight size={20}/></a>
        <div className="contact-bottom"><span>AJAY ARRAM · PYTHON FULL STACK DEVELOPER</span>
          <div className="socials">
            <a href={github} target="_blank" rel="noreferrer">GH</a>
            <a href={linkedin} target="_blank" rel="noreferrer">in</a>
            <a href={`mailto:${email}`} aria-label="Email"><Mail/></a>
          </div>
        </div>
      </div>
    </section>
    <footer><div className="wrap footer-inner"><span>© 2026 Ajay Arram</span><span>Designed & built with care.</span><a href="#home">Back to top ↑</a></div></footer>
  </main>;
}

export default App;