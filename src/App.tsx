import {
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
  Moon,
  Phone,
  Rocket,
  Server,
  Sun,
  X,
} from "lucide-react";
import { CSSProperties, MouseEvent, useEffect, useState, lazy, Suspense } from "react";
import { projects, type Project } from "./projects";
import StartupLogo from "./components/StartupLogo";
import { startup } from "./startup";

const StatueBackground = lazy(() => import("./components/StatueBackground"));

const navigation = [
  { label: "About", href: "#about" },
  { label: "Startup", href: "#startup" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
];

const skillGroups = [
  {
    icon: Braces,
    title: "Languages",
    skills: ["C++", "Python", "Java", "JavaScript", "TypeScript", "SQL", "HTML5", "CSS3"],
  },
  {
    icon: Layers3,
    title: "Software engineering",
    skills: ["Object-Oriented Programming", "Data Structures & Algorithms", "Debugging", "Input Validation", "File I/O"],
  },
  {
    icon: Server,
    title: "Back end & data",
    skills: ["Node.js", "Express.js", "REST APIs", "Authentication", "CRUD", "SQLite", "NoSQL"],
  },
  {
    icon: Database,
    title: "Interfaces & tools",
    skills: ["React", "Vite", "Responsive Design", "UI/UX", "Git", "GitHub", "Postman", "Vercel", "Netlify"],
  },
];

function ProjectLink({ project }: { project: Project }) {
  return project.websiteUrl ? (
    <a className="project-link" href={project.websiteUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} website`}>
      <ExternalLink size={17} /> View website
    </a>
  ) : (
    <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} on GitHub`}>
      <Github size={17} /> View on GitHub
    </a>
  );
}

function ProjectCard({ project }: { project: Project }) {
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
        <div className="project-visual">
          <img src={project.image ?? undefined} alt={project.imageAlt} loading="lazy" />
        </div>
        <div className="project-copy">
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <div className="tag-row">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <ProjectLink project={project} />
        </div>
      </div>
    </article>
  );
}

function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All projects");
  const categories = ["All projects", "Console apps", "Full stack", "Web experiences", "Games & experiments"];
  const visibleProjects = projects.filter((project) =>
    (category === "All projects" || project.category === category) &&
    [project.title, project.repo, project.description, ...project.tags].join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );
  const featuredProjects = visibleProjects.filter((project) => project.image);
  const otherProjects = visibleProjects.filter((project) => !project.image);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">(() =>
    document.documentElement.dataset.theme === "light" ? "light" : "dark",
  );
  const [mintLight, setMintLight] = useState(false);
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
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "light" ? "#f7f7fb" : "#07070d");
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Storage can be blocked. The switch still works for this visit.
    }
  }, [theme]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <main id="top">
      <Suspense fallback={null}>
        <StatueBackground mint={mintLight} />
      </Suspense>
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

          <div className="nav-actions">
            <button
              className="theme-button"
              type="button"
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              title={theme === "dark" ? "Light theme" : "Dark theme"}
              onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <a className="nav-cta" href="#contact">
              Let&apos;s connect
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
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? "is-open" : ""}`}>
        <nav aria-label="Mobile navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <a className="primary-button" href="#contact" onClick={() => setMenuOpen(false)}>
            Let&apos;s connect
          </a>
        </nav>
      </div>

      <section className="hero">
        <div className="hero-noise" aria-hidden="true" />
        <div className="container hero-layout">
          <div className="hero-copy">
            <div className="availability-pill">
              <span /> Available for internships and projects
            </div>
            <h1>
              Software <span>engineer.</span>
            </h1>
            <p className="hero-description">
              I&apos;m Dennis Osagiede, a computer science student in Orlando. I design, build,
              and test software in C++, Python, JavaScript, and SQL.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#projects">
                See my projects
              </a>
              <a className="secondary-button" href="./Dennis-Osagiede-Resume.pdf" download>
                <Download size={18} /> Download résumé
              </a>
            </div>
          </div>

          <div className="hero-scene-wrap">
            <button
              className="statue-color"
              type="button"
              aria-label="Change the light color on the 3D portrait"
              aria-pressed={mintLight}
              onClick={() => setMintLight((current) => !current)}
            />
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="container">
          <div className="about-main">
            <h2 className="large-statement">
              Analytical by nature, creative by choice, and always focused on turning
              complex problems into reliable software.
            </h2>
            <div className="about-details">
              <div>
                <p>
                  I&apos;m a computer science student and freelance software developer.
                  I&apos;ve built C++ console applications, a data tool written entirely in
                  Python, and full-stack applications with their own APIs and databases.
                  I enjoy taking software from early requirements through design, testing,
                  and deployment.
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

      <section className="section startup-section" id="startup">
        <div className="container">
          <div className="section-heading startup-heading">
            <StartupLogo />
            <h2>{startup.name}, my own startup</h2>
          </div>
          <img
            className="startup-picture"
            src="./startup.webp"
            width={1440}
            height={640}
            loading="lazy"
            alt="Ready-made websites for a cleaning company, a nail salon, a restaurant, a barber and a clothing shop, standing against a yellow wall."
          />
          <div className="startup-details">
            <p className="startup-lead">
              I started {startup.name} to make websites for small businesses, like barbers,
              restaurants, cleaning companies, and clothing shops.
            </p>
            <dl>
              <div>
                <dt>Ready-made websites</dt>
                <dd>Eight designs so far, each for a different kind of business. $399, paid once.</dd>
              </div>
              <div>
                <dt>Custom websites</dt>
                <dd>Designed and built around one business and what its customers need.</dd>
              </div>
            </dl>
          </div>
          {startup.url && (
            <a className="project-link" href={startup.url} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={17} /> Visit the {startup.name} website
            </a>
          )}
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="container">
          <div className="section-heading">
            <h2>Tools I use to take an idea from concept to deployment.</h2>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
                <article className="skill-card" key={group.title}>
                  <span className="skill-icon"><Icon size={22} /></span>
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
            <h2>Projects</h2>
          </div>
          <p className="project-intro">Three I’d show you first, then more of my public work.</p>
          <div className="project-toolbar">
            <label className="project-search">Search projects<input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try C++, Python, or a project name…" /></label>
            <div className="project-filters" aria-label="Filter projects">{categories.map((item) => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
          </div>
          <p className="project-count" role="status">Showing {visibleProjects.length} of {projects.length} projects</p>
          <div className="projects-grid">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.repo} project={project} />
            ))}
          </div>
          {otherProjects.length > 0 && (
            <div className="more-projects">
              <h3>More projects</h3>
              <ul>
                {otherProjects.map((project) => (
                  <li key={project.repo}>
                    <h4>{project.title}</h4>
                    <p>{project.description}</p>
                    <ProjectLink project={project} />
                  </li>
                ))}
              </ul>
            </div>
          )}
          {visibleProjects.length === 0 && <div className="project-empty"><h3>No matching projects</h3><p>Try another search or reset the filters.</p><button type="button" onClick={() => { setQuery(""); setCategory("All projects"); }}>Reset filters</button></div>}
          <div className="projects-note">
            <p>Updated December 2026</p>
            <a href="https://github.com/ddenstar" target="_blank" rel="noopener noreferrer">
              <Github size={18} /> See all my code on GitHub
            </a>
          </div>
        </div>
      </section>

      <section className="section experience-section" id="experience">
        <div className="container experience-layout">
          <div className="experience-intro">
            <h2>Experience and education</h2>
          </div>
          <div className="timeline">
            <article className="timeline-item">
              <div className="timeline-marker"><Rocket size={20} /></div>
              <div className="timeline-content">
                <div className="timeline-meta">
                  <span>December 2026 — Present</span>
                  <span>Orlando, Florida</span>
                </div>
                <h3>Founder</h3>
                <p className="timeline-company">{startup.name}</p>
                <ul>
                  <li><CheckCircle2 size={17} /> Started a company that makes websites for small businesses.</li>
                  <li><CheckCircle2 size={17} /> Created eight ready-made website designs, from barbers to photographers.</li>
                  <li><CheckCircle2 size={17} /> Set the prices and the plan for ready-made and custom websites.</li>
                </ul>
              </div>
            </article>

            <article className="timeline-item">
              <div className="timeline-marker"><Code2 size={20} /></div>
              <div className="timeline-content">
                <div className="timeline-meta">
                  <span>2022 — Present</span>
                  <span>Remote</span>
                </div>
                <h3>Freelance Software Developer</h3>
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
            <h2>Let&apos;s build something people remember.</h2>
            <p>
              I&apos;m interested in software engineering internships, freelance projects,
              and teams that value curiosity, quality, and thoughtful execution.
            </p>
          </div>
          <div className="contact-actions">
            <a
              className="contact-primary"
              href="mailto:tcflicxer@gmail.com"
            >
              <Mail size={20} /> tcflicxer@gmail.com
            </a>
            <a href="tel:+12817103618"><Phone size={18} /> (281) 710-3618</a>
            <a
              href="https://www.linkedin.com/in/dennis-osagiede-a4b028221/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={18} /> Connect on LinkedIn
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
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </main>
  );
}

export default App;
