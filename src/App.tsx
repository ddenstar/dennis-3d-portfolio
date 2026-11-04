import {
  ArrowDownRight,
  ArrowRight,
  Braces,
  CheckCircle2,
  Code2,
  Database,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  Server,
  Sparkles,
  TerminalSquare,
  X,
} from "lucide-react";
import { CSSProperties, MouseEvent, useEffect, useState } from "react";
import { projects } from "./projects";
import HeroScene from "./components/HeroScene";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
];

const skillGroups = [
  {
    icon: Braces,
    title: "Languages",
    skills: ["JavaScript", "Python", "Java", "C++", "SQL", "HTML5", "CSS3"],
  },
  {
    icon: Layers3,
    title: "Front end",
    skills: ["React", "Responsive Design", "UI/UX", "TypeScript", "Vite"],
  },
  {
    icon: Server,
    title: "Back end",
    skills: ["Node.js", "Express.js", "REST APIs", "Authentication", "CRUD"],
  },
  {
    icon: Database,
    title: "Tools & data",
    skills: ["SQL", "NoSQL", "Git", "GitHub", "Postman", "Vercel", "Netlify"],
  },
];


function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const [style, setStyle] = useState<CSSProperties>({});

  const handleMove = (event: MouseEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    const rotateY = (x - 0.5) * 12;
    const rotateX = (0.5 - y) * 10;

    setStyle({
      "--card-rotate-x": `${rotateX}deg`,
      "--card-rotate-y": `${rotateY}deg`,
      "--card-light-x": `${x * 100}%`,
      "--card-light-y": `${y * 100}%`,
    } as CSSProperties);
  };

  return (
    <article
      className="project-card"
      style={style}
      onMouseMove={handleMove}
      onMouseLeave={() => setStyle({})}
    >
      <div className="project-card-inner">
        <div className="project-visual" aria-hidden="true">
          <span className="project-grid" />
          <span className="project-orbit project-orbit-one" />
          <span className="project-orbit project-orbit-two" />
          <strong>{project.symbol}</strong>
          <span className="project-number">{project.index}</span>
        </div>
        <div className="project-copy">
          <div className="project-category">{project.featured ? "Featured / " : ""}{project.category}</div>
          <div className="project-title-row">
            <h3>{project.title}</h3>
            <ArrowDownRight size={24} />
          </div>
          <p>{project.description}</p>
          <div className="tag-row">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          {project.websiteUrl ? <a className="project-link" href={project.websiteUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} website`}><ExternalLink size={17} /> View website <ArrowRight size={15} /></a> : <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} on GitHub`}><Github size={17} /> View on GitHub <ArrowRight size={15} /></a>}
        </div>
      </div>
    </article>
  );
}

function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All projects");
  const categories = ["All projects", "Full stack", "Web experiences", "Games & experiments", "Repository setup"];
  const visibleProjects = projects.filter((project) =>
    (category === "All projects" || project.category === category) &&
    [project.title, project.repo, project.description, ...project.tags].join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handlePointer = (event: PointerEvent) => {
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
    };

    window.addEventListener("pointermove", handlePointer, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointer);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <main id="top">
      <div className="cursor-glow" aria-hidden="true" />
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container nav-inner">
          <a className="brand" href="#top" aria-label="Dennis Osagiede home">
            <span className="brand-mark">DO</span>
            <span>
              Dennis <strong>Osagiede</strong>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <a className="nav-cta" href="#contact">
            Let&apos;s connect <ArrowRight size={16} />
          </a>

          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((current) => !current)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? "is-open" : ""}`}>
        <nav aria-label="Mobile navigation">
          {navigation.map((item, index) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              <span>0{index + 1}</span>
              {item.label}
            </a>
          ))}
          <a className="primary-button" href="#contact" onClick={() => setMenuOpen(false)}>
            Let&apos;s connect <ArrowRight size={18} />
          </a>
        </nav>
      </div>

      <section className="hero">
        <div className="hero-noise" aria-hidden="true" />
        <div className="container hero-layout">
          <div className="hero-copy">
            <div className="availability-pill">
              <span /> Available for internships & projects
            </div>
            <p className="hero-kicker">Full-Stack Developer · Computer Science Student</p>
            <h1>
              Building digital products that feel
              <span>alive.</span>
            </h1>
            <p className="hero-description">
              I&apos;m Dennis, an Orlando-based developer creating responsive front ends,
              dependable back ends, and interactive web experiences from idea to deployment.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#projects">
                Explore my work <ArrowRight size={18} />
              </a>
              <a className="secondary-button" href="./Dennis-Osagiede-Resume.pdf" download>
                <Download size={18} /> Download résumé
              </a>
            </div>
            <div className="hero-stats" aria-label="Career highlights">
              <div>
                <strong>{projects.length}</strong>
                <span>Selected repositories</span>
              </div>
              <div>
                <strong>Full</strong>
                <span>Stack capability</span>
              </div>
              <div>
                <strong>Orlando</strong>
                <span>Based in Florida</span>
              </div>
            </div>
          </div>

          <div className="hero-scene-wrap">
            <div className="scene-status scene-status-top">
              <TerminalSquare size={17} />
              <span>Currently building</span>
              <strong>AI Animation Studio</strong>
            </div>
            <div className="scene-status scene-status-floral">
              <TerminalSquare size={17} />
              <span>Currently building</span>
              <strong>Floral Haven</strong>
            </div>
            <div className="scene-status scene-status-bottom">
              <Code2 size={17} />
              <span>Move your cursor</span>
              <strong>Click the core</strong>
            </div>
            <div className="hero-scene" aria-label="Interactive abstract 3D developer visualization">
              <HeroScene />
            </div>
            <div className="scene-caption">
              <span>React</span>
              <span>Three.js</span>
              <span>TypeScript</span>
            </div>
          </div>
        </div>
        <a className="scroll-cue" href="#about" aria-label="Scroll to about section">
          Scroll to explore <ArrowDownRight size={17} />
        </a>
      </section>

      <section className="marquee" aria-label="Technical specialties">
        <div className="marquee-track">
          {["FRONT END", "BACK END", "UI / UX", "REST APIS", "DATABASES", "PROBLEM SOLVING", "FRONT END", "BACK END", "UI / UX", "REST APIS", "DATABASES", "PROBLEM SOLVING"].map((item, index) => (
            <span key={`${item}-${index}`}>
              {item} <Sparkles size={16} />
            </span>
          ))}
        </div>
      </section>

      <section className="section" id="about">
        <div className="container about-grid">
          <div className="section-label">
            <span>01</span>
            <p>About me</p>
          </div>
          <div className="about-main">
            <p className="large-statement">
              Analytical by nature, creative by choice, and always focused on turning
              <em> complex problems into clear digital experiences.</em>
            </p>
            <div className="about-details">
              <div>
                <p>
                  I&apos;m a motivated Computer Science student and freelance full-stack
                  developer with hands-on experience building responsive web applications.
                  I enjoy taking products from early requirements and interface design
                  through API development, data integration, testing, and deployment.
                </p>
                <p>
                  My background in content evaluation and analytical work strengthened my
                  attention to detail, communication, research, and commitment to quality.
                </p>
              </div>
              <div className="location-card">
                <MapPin size={23} />
                <span>Based in</span>
                <strong>Orlando, Florida</strong>
                <p>Open to remote collaboration and internship opportunities.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-number">02</span>
              <p>Technical toolkit</p>
            </div>
            <h2>Tools I use to take an idea from concept to deployment.</h2>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, groupIndex) => {
              const Icon = group.icon;
              return (
                <article className="skill-card" key={group.title}>
                  <div className="skill-card-top">
                    <span className="skill-icon"><Icon size={22} /></span>
                    <span>0{groupIndex + 1}</span>
                  </div>
                  <h3>{group.title}</h3>
                  <div className="skill-list">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="container">
          <div className="section-heading projects-heading">
            <div>
              <span className="section-number">03</span>
              <p>My GitHub projects</p>
            </div>
            <h2>Real projects. Experiments. Everything I’m building.</h2>
          </div>
          <p className="project-intro">From full-stack storefronts to small interactive experiments. Explore my public work, open the source, and follow the journey.</p>
          <div className="project-toolbar">
            <label className="project-search">Search projects<input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try React, games, or a project name…" /></label>
            <div className="project-filters" aria-label="Filter projects">{categories.map((item) => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
          </div>
          <p className="project-count" role="status">Showing {visibleProjects.length} of {projects.length} repositories</p>
          <div className="projects-grid">
            {visibleProjects.map((project) => (
              <ProjectCard key={project.index} project={project} />
            ))}
          </div>
          {visibleProjects.length === 0 && <div className="project-empty"><h3>No matching projects</h3><p>Try another search or reset the filters.</p><button type="button" onClick={() => { setQuery(""); setCategory("All projects"); }}>Reset filters</button></div>}
          <div className="projects-note">
            <p>{projects.length} selected public repositories · Updated November 2026.</p>
            <a href="https://github.com/ddenstar" target="_blank" rel="noopener noreferrer">
              <Github size={18} /> Explore my GitHub <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>

      <section className="section experience-section" id="experience">
        <div className="container experience-layout">
          <div className="experience-intro">
            <span className="section-number">04</span>
            <p>Experience & education</p>
            <h2>A foundation in software engineering, PC building, and real project delivery.</h2>
          </div>
          <div className="timeline">
            <article className="timeline-item">
              <div className="timeline-marker"><Code2 size={20} /></div>
              <div className="timeline-content">
                <div className="timeline-meta">
                  <span>2022 — Present</span>
                  <span>Remote</span>
                </div>
                <h3>Freelance Full-Stack Developer</h3>
                <p className="timeline-company">Self-employed</p>
                <ul>
                  <li><CheckCircle2 size={17} /> Designed and delivered responsive full-stack applications.</li>
                  <li><CheckCircle2 size={17} /> Developed REST APIs and integrated databases for dynamic products.</li>
                  <li><CheckCircle2 size={17} /> Managed projects from requirements through deployment and handoff.</li>
                  <li><CheckCircle2 size={17} /> Maintained client communication and delivered within agreed scope.</li>
                </ul>
              </div>
            </article>

            <article className="timeline-item">
              <div className="timeline-marker"><Server size={20} /></div>
              <div className="timeline-content">
                <div className="timeline-meta">
                  <span>Over the years</span>
                  <span>Hardware experience</span>
                </div>
                <h3>PC Building &amp; Sales</h3>
                <p>
                  Hands-on experience building PCs and selling many systems over the years.
                  Combining an interest in computer hardware with practical building and sales experience.
                </p>
              </div>
            </article>

            <article className="timeline-item">
              <div className="timeline-marker"><GraduationCap size={21} /></div>
              <div className="timeline-content">
                <div className="timeline-meta">
                  <span>Computer Science</span>
                  <span>Houston, TX</span>
                </div>
                <h3>Associate of Science</h3>
                <p className="timeline-company">Lone Star College</p>
                <p>
                  Coursework includes Data Structures & Algorithms, Discrete Mathematics,
                  Statistics, Linear Algebra, Calculus, Software Engineering, and Database Systems.
                  Continuing studies toward a Bachelor of Science in Computer Science.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="container contact-card">
          <div className="contact-orb" aria-hidden="true" />
          <div className="contact-copy">
            <span>Have an opportunity or idea?</span>
            <h2>Let&apos;s build something people remember.</h2>
            <p>
              I&apos;m interested in front-end and full-stack internships, freelance projects,
              and teams that value curiosity, quality, and thoughtful execution.
            </p>
          </div>
          <div className="contact-actions">
            <a
              className="contact-primary"
              href="mailto:Osagiededdennis@gmail.com"
            >
              <Mail size={20} /> Osagiededdennis@gmail.com
            </a>
            <a href="tel:+12817103618"><Phone size={18} /> (281) 710-3618</a>
            <a
              href="https://www.linkedin.com/in/dennis-osagiede-a4b028221/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={18} /> Connect professionally <ArrowRight size={13} />
            </a>
          </div>
        </div>
      </section>

      <footer>
        <div className="container footer-inner">
          <a className="brand" href="#top">
            <span className="brand-mark">DO</span>
            <span>Dennis <strong>Osagiede</strong></span>
          </a>
          <p>Designed and developed with React, TypeScript, and Three.js.</p>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}

export default App;
