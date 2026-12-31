import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { portfolio, type Project } from "./content";
import { NameStage } from "./NameStage";
import "./styles.css";

type IconName = "arrow" | "down" | "diagonal" | "github" | "linkedin" | "menu" | "close" | "mail";
function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M4 12h15M13 6l6 6-6 6" /></>,
    down: <><path d="M12 4v15M6 13l6 6 6-6" /></>,
    diagonal: <><path d="M6 18 18 6M8 6h10v10" /></>,
    github: <><path d="M9 19c-4 1-4-2-6-2m12 5v-3.5a3 3 0 0 0-.8-2.3c2.7-.3 5.6-1.3 5.6-6a4.7 4.7 0 0 0-1.3-3.3 4.4 4.4 0 0 0-.1-3.3s-1-.3-3.5 1.3a12 12 0 0 0-6.3 0C6.1 4.3 5.1 4.6 5.1 4.6A4.4 4.4 0 0 0 5 7.9a4.7 4.7 0 0 0-1.3 3.3c0 4.7 2.9 5.7 5.6 6a3 3 0 0 0-.8 2.3V22" /></>,
    linkedin: <><path d="M5 9v10M5 5v.1M10 19V9m0 4c0-5 8-5 8 0v6" /><circle cx="5" cy="5" r="1" /></>,
    menu: <><path d="M4 8h16M4 16h16" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" /><path d="m3 6 9 7 9-7" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
function Mark() {
  return <svg viewBox="0 0 42 42" aria-hidden="true" className="mark"><path d="M5 6h16l11 11v8L21 36H5V6Zm6 6v18h8l7-7v-4l-7-7h-8Z" fill="currentColor"/><path d="M34 6h5L25 36h-5z" fill="currentColor"/></svg>;
}

function StudentProfile() {
  const programming = portfolio.skills.find(group => group.label === "Programming")?.items ?? [];
  const learning = portfolio.skills.find(group => group.label === "Currently learning")?.items ?? [];
  return <aside className="student-profile" aria-label="Student profile">
    <div className="profile-heading"><span className="tiny-square"/> Student profile</div>
    <div className="profile-study">
      <span className="profile-degree">{portfolio.education.degree}</span>
      <strong>{portfolio.education.specializationShort}</strong>
      <span>{portfolio.education.specialization}</span>
    </div>
    <dl className="profile-facts">
      <div><dt>University</dt><dd>{portfolio.education.institution}<br/>{portfolio.education.campus}</dd></div>
      <div><dt>Programming</dt><dd>{programming.join(" · ")}</dd></div>
      <div><dt>Learning</dt><dd>{learning.join(" · ")}</dd></div>
    </dl>
    {portfolio.sections.some(s => s.id === "about") && <a className="profile-link" href="#about">More about me <Icon name="arrow" size={16}/></a>}
  </aside>;
}

function useAmbient() {
  useEffect(() => {
    if (!portfolio.ambientEnabled) return;
    const root = document.documentElement;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = window.matchMedia("(pointer: fine)");
    let x = innerWidth * .68, y = innerHeight * .35, tx = x, ty = y, frame = 0;
    const tick = () => {
      x += (tx - x) * .085; y += (ty - y) * .085;
      root.style.setProperty("--light-x", x + "px");
      root.style.setProperty("--light-y", y + "px");
      if (Math.abs(tx - x) + Math.abs(ty - y) > .2) frame = requestAnimationFrame(tick);
      else frame = 0;
    };
    const move = (e: PointerEvent) => {
      if (motion.matches || !pointer.matches || e.pointerType === "touch") return;
      tx = e.clientX; ty = e.clientY;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => { window.removeEventListener("pointermove", move); if (frame) cancelAnimationFrame(frame); };
  }, []);
}
function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return <div className="section-label"><span className="label-number">{number}</span><span className="label-line" />{children}</div>;
}
function SocialLinks() {
  return <div className="social-links">
    <a href={portfolio.links.github} target="_blank" rel="noreferrer"><Icon name="github" size={17}/> GitHub <Icon name="diagonal" size={13}/></a>
    <a href={portfolio.links.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" size={17}/> LinkedIn <Icon name="diagonal" size={13}/></a>
  </div>;
}
function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: "-20% 0px -55% 0px" });
    portfolio.sections.forEach(s => { const el = document.getElementById(s.id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  return <header className="site-header">
    <div className="header-inner wrap">
      <a className="brand" href="#top" onClick={() => { setOpen(false); setActive(""); }} aria-label={portfolio.name + ", home"}><Mark/><span>{portfolio.name.split(" ")[0].toUpperCase()}<span className="brand-dot">.</span></span></a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="main-nav" aria-label={open ? "Close navigation" : "Open navigation"}><Icon name={open ? "close" : "menu"}/></button>
      <nav id="main-nav" className={open ? "nav open" : "nav"} aria-label="Main navigation">
        {portfolio.sections.map((s, i) => <a key={s.id} href={"#" + s.id} className={active === s.id ? "active" : ""} onClick={() => { setOpen(false); setActive(s.id); }}><small>{String(i + 1).padStart(2, "0")}</small>{s.label}</a>)}
      </nav>
    </div>
  </header>;
}
function Hero() {
  const work = portfolio.sections.find(s => s.id === "work");
  const contact = portfolio.sections.find(s => s.id === "contact");
  return <section className="hero wrap" aria-labelledby="hero-title">
    <NameStage/>
    <div className="hero-main">
      <div className="hero-copy">
        <div className="eyebrow"><span className="accent-dash"/> About me</div>
        <p className="intro">{portfolio.introduction}</p>
        <div className="hero-actions">
          {work && <a className="button primary" href="#work">Explore projects <Icon name="arrow"/></a>}
          {contact && <a className="button secondary" href="#contact">Contact me <Icon name="diagonal" size={16}/></a>}
        </div>
        <SocialLinks/>
      </div>
      <StudentProfile/>
    </div>
    <div className="hero-rail">
      <span><i className="status-dot"/> {portfolio.learningStatus}</span>
      <span className="rail-location">{portfolio.location}</span>
      <a href={work ? "#work" : "#contact"}>Scroll to explore <Icon name="down" size={15}/></a>
    </div>
  </section>;
}

function assetUrl(path: string) {
  return /^(https?:|data:|blob:)/i.test(path) ? path : import.meta.env.BASE_URL + path.replace(/^\/+/, "");
}

function ProjectCover({ project, number }: { project: Project; number: number }) {
  if (project.image) return <img className="project-image" src={assetUrl(project.image)} alt={project.imageAlt} loading="lazy"/>;
  return <div className="project-cover">
    <div className="cover-label">Project {String(number).padStart(2, "0")}</div>
    <div><h3>{project.name}</h3><p>{project.summary}</p></div>
    <div className="cover-type">{project.type}</div>
  </div>;
}

function ProjectDialog({ project, close }: { project: Project | null; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (project && dialog && !dialog.open) dialog.showModal();
    if (!project && dialog?.open) dialog.close();
  }, [project]);
  return <dialog ref={ref} className="case-dialog" aria-labelledby="case-title" onClose={close} onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
    {project && <div className="dialog-content">
      <button className="dialog-close" onClick={() => ref.current?.close()} aria-label="Close case study"><Icon name="close"/></button>
      <div className="eyebrow"><span className="accent-dash"/> CASE STUDY</div>
      <h2 id="case-title">{project.name}</h2><p className="dialog-summary">{project.summary}</p>
      {project.image && <img className="project-image" src={assetUrl(project.image)} alt={project.imageAlt}/>}
      <div className="case-details">
        {[["Overview", project.overview], ["Problem", project.problem], ["Solution", project.solution], ["My contribution", project.contribution || "To be added."], ["Technologies", project.technologies.join(" · ") || "To be added."], ["Event", [project.event, project.eventDescription, project.result, project.participation].filter(Boolean).join(" · ")]].map(([title, value]) => <div className="detail-row" key={title}><h3>{title}</h3><p>{value}</p></div>)}
      </div>
      {project.url && <a className="button primary" href={project.url} target="_blank" rel="noreferrer">Visit project <Icon name="diagonal"/></a>}
    </div>}
  </dialog>;
}
function Work({ select, number }: { select: (p: Project) => void; number: string }) {
  return <section id="work" className="section wrap">
    <SectionLabel number={number}>Selected projects</SectionLabel>
    <div className="section-heading"><h2>{portfolio.copy.workTitle}<span className="accent">.</span></h2><span className="count-label">{String(portfolio.projects.length).padStart(2, "0")} PROJECT{portfolio.projects.length === 1 ? "" : "S"}</span></div>
    <div className="project-list">{portfolio.projects.map((p, i) => <article className="project-row" key={p.id}>
      <ProjectCover project={p} number={i + 1}/>
      <div className="project-copy">
        {p.image && <h3>{p.name}</h3>}
        <div className="micro">Project overview</div>
        <p>{p.overview || p.summary}</p>
        <div className="project-facts">{p.result && <span>{p.result}</span>}{p.event && <span>{p.event}</span>}</div>
        <button className="text-button" onClick={() => select(p)}>Read case study <Icon name="arrow" size={18}/></button>
      </div>
    </article>)}</div>
    {portfolio.copy.moreProjects && <p className="more-note"><span>＋</span> {portfolio.copy.moreProjects}</p>}
  </section>;
}
function About({ number }: { number: string }) {
  return <section id="about" className="section wrap">
    <SectionLabel number={number}>About me</SectionLabel>
    <div className="editorial"><h2>{portfolio.about.title}<span className="accent">_</span></h2><div className="prose">{portfolio.about.paragraphs.map(p => <p key={p}>{p}</p>)}</div></div>
  </section>;
}
function Toolkit({ number }: { number: string }) {
  return <section id="toolkit" className="section wrap">
    <SectionLabel number={number}>Skills & interests</SectionLabel>
    <div className="section-heading"><h2>{portfolio.copy.toolkitTitle}<span className="accent">.</span></h2></div>
    <div className="skill-list">{portfolio.skills.map((group, i) => <div className="skill-row" key={group.label}><h3><span>0{i+1}</span>{group.label}</h3><div>{group.items.map(item => <span className="skill-tag" key={item}>{item}</span>)}</div></div>)}</div>
  </section>;
}
function Education({ number }: { number: string }) {
  const e = portfolio.education;
  return <section id="education" className="section wrap">
    <SectionLabel number={number}>Education</SectionLabel>
    <div className="editorial"><h2>{portfolio.copy.educationTitle}<span className="accent">.</span></h2><div className="education-copy"><p className="micro">SRM KTR</p><h3>{e.degree}</h3><p>{e.specialization}</p><p>{e.institution}<br/>{e.campus}</p>
      {e.cgpa && <div className="academic-stat"><span>Current CGPA</span><strong>{e.cgpa}</strong></div>}
      {e.graduationYear && <p>Graduation year: {e.graduationYear}</p>}{e.achievements.map(a => <p key={a}>{a}</p>)}
    </div></div>
  </section>;
}
function Contact({ number }: { number: string }) {
  return <section id="contact" className="section contact-section wrap">
    <SectionLabel number={number}>Contact</SectionLabel>
    <h2>{portfolio.copy.contactTitle[0]}<br/>{portfolio.copy.contactTitle[1]}<span className="accent">?</span></h2>
    <p>{portfolio.copy.contactText}</p>
    <p className="email-note">{portfolio.links.email ? <>Email: <a href={"mailto:" + portfolio.links.email}>{portfolio.links.email}</a></> : "Email: not added yet"}</p>
    <div className="contact-actions">
      {portfolio.links.email && <a className="button primary" href={"mailto:" + portfolio.links.email}><Icon name="mail"/> Email me</a>}
      <a className={portfolio.links.email ? "button secondary" : "button primary"} href={portfolio.links.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <Icon name="diagonal"/></a>
      <a className="button secondary" href={portfolio.links.github} target="_blank" rel="noreferrer">GitHub <Icon name="diagonal"/></a>
    </div>
  </section>;
}
function App() {
  useAmbient();
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .08 });
    document.querySelectorAll(".section").forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  const [project, setProject] = useState<Project | null>(null);
  return <><a className="skip" href="#hero-title">Skip to content</a>{portfolio.ambientEnabled && <div className="ambient" aria-hidden="true"/>}<div className="grain" aria-hidden="true"/>
    <div className="site" id="top"><Header/><main><Hero/>
      {portfolio.sections.map((s, i) => {
        const number = String(i + 1).padStart(2, "0");
        switch (s.id) {
          case "work": return <Work key={s.id} number={number} select={setProject}/>;
          case "about": return <About key={s.id} number={number}/>;
          case "toolkit": return <Toolkit key={s.id} number={number}/>;
          case "education": return <Education key={s.id} number={number}/>;
          case "contact": return <Contact key={s.id} number={number}/>;
          default: return null;
        }
      })}
    </main><footer className="footer"><div className="wrap footer-inner"><a className="footer-brand" href="#top"><Mark/> {portfolio.name}</a><span>Developer portfolio</span><a href="#top">Back to top ↑</a></div></footer></div>
    <ProjectDialog project={project} close={() => setProject(null)}/>
  </>;
}
createRoot(document.getElementById("root")!).render(<React.StrictMode><App/></React.StrictMode>);
