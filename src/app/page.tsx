"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  Aperture,
  AudioLines,
  Blend,
  Check,
  CirclePlay,
  Clapperboard,
  Film,
  Menu,
  MoveUpRight,
  Palette,
  Play,
  Sparkles,
  Moon,
  Sun,
  WandSparkles,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const forgottenWalletImage = "/forgotten-wallet-honesty.jpg";
const forgottenWalletVideo = "https://youtube.com/shorts/abh8KPwC5uY";

type Project = {
  number: string;
  title: string;
  category: string;
  type: string;
  className: string;
  image: string;
  description: string;
  href?: string;
};

const projects: Project[] = [
  {
    number: "01",
    title: "Social media campaign",
    category: "Social Media Design",
    type: "Campaign concept",
    className: "campaign",
    image:
      "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1200&q=85",
    description: "A bold, visual-first direction for a social campaign.",
  },
  {
    number: "02",
    title: "Creative advertisement",
    category: "Graphic Design",
    type: "Art direction",
    className: "advertisement",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85",
    description: "Editorial styling and considered campaign layouts.",
  },
  {
    number: "03",
    title: "Stories in motion",
    category: "Video Editing",
    type: "Video & storytelling",
    className: "film",
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=85",
    description: "A cinematic frame for visual stories and moving image.",
  },
  {
    number: "04",
    title: "Type in motion",
    category: "Motion Graphics",
    type: "Motion design",
    className: "motion",
    image:
      "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1200&q=85",
    description: "An exploration of rhythm, type and graphic movement.",
  },
  {
    number: "05",
    title: "Synthetic / natural",
    category: "AI Creative Projects",
    type: "Creative experiment",
    className: "ai",
    image:
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=85",
    description: "A study in surreal imagery and AI-assisted art direction.",
  },
];

const filters = [
  "All work",
  "Graphic Design",
  "Video Editing",
  "Motion Graphics",
  "Social Media Design",
  "AI Creative Projects",
];

const services = [
  {
    number: "01",
    title: "Graphic design",
    description:
      "Visual identities and digital-first creative built to make a lasting impression.",
    items: ["Social media creatives", "Promotional graphics", "Digital ads", "Branding concepts"],
    Icon: Palette,
    tone: "violet",
  },
  {
    number: "02",
    title: "Video editing",
    description:
      "Thoughtful edits that bring together story, sound and a distinctive visual rhythm.",
    items: ["Video editing", "Cinematic transitions", "Colour grading", "Audio synchronisation"],
    Icon: Clapperboard,
    tone: "blue",
  },
  {
    number: "03",
    title: "Motion graphics",
    description:
      "Expressive movement and animated graphics that give ideas a little more life.",
    items: ["Animated typography", "Motion design", "Visual effects", "Promo content"],
    Icon: AudioLines,
    tone: "orange",
  },
  {
    number: "04",
    title: "AI creative production",
    description:
      "Curious, considered experimentation with emerging tools and creative workflows.",
    items: ["AI-assisted video", "Visual concepts", "Creative experiments", "Content workflows"],
    Icon: WandSparkles,
    tone: "mint",
  },
];

const tools = [
  { name: "Photoshop", mark: "Ps", color: "tool-ps" },
  { name: "Illustrator", mark: "Ai", color: "tool-ai" },
  { name: "Premiere Pro", mark: "Pr", color: "tool-pr" },
  { name: "After Effects", mark: "Ae", color: "tool-ae" },
  { name: "DaVinci Resolve", mark: "DaV", color: "tool-davinci" },
  { name: "AI creative tools", mark: "✳", color: "tool-ai-tools" },
  { name: "Figma", mark: "F", color: "tool-figma" },
];

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/keshma-salgado-6541932a8/",
    mark: "in",
  },
  { name: "GitHub", href: "https://github.com/keshmaSalgado", mark: "GH" },
  { name: "YouTube", href: "https://www.youtube.com/@case-k2t", mark: "▶" },
];

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("All work");
  const [menuOpen, setMenuOpen] = useState(false);
  const [formMessage, setFormMessage] = useState("");
  const [lightMode, setLightMode] = useState(false);

  const visibleProjects =
    activeFilter === "All work"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const projectType = String(formData.get("projectType") ?? "Not specified");
    const message = String(formData.get("message") ?? "");
    const subject = encodeURIComponent(`Creative project enquiry — ${projectType}`);
    const body = encodeURIComponent(
      `Hello Keshma,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}\nProject type: ${projectType}`,
    );
    setFormMessage("Your email app is opening with the project details.");
    window.location.href = `mailto:keshmasalgado11@gmail.com?subject=${subject}&body=${body}`;
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <main className={lightMode ? "theme-light" : undefined}>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Keshma Salgado, home">
          <span className="wordmark-mark"><span className="wordmark-mark-letter">K</span><span className="wordmark-mark-dot">.</span></span>
          <span className="wordmark-copy">KESHMA SALGADO<small>CREATIVE PORTFOLIO</small></span>
        </a>
        <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#work" onClick={closeMenu}>Selected work</a>
          <a href="#case" onClick={closeMenu}>YouTube</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <button
          className="theme-toggle"
          type="button"
          aria-label={lightMode ? "Switch to dark mode" : "Switch to light mode"}
          aria-pressed={lightMode}
          onClick={() => setLightMode((current) => !current)}
        >
          {lightMode ? <Moon size={15} /> : <Sun size={15} />}
          <span>{lightMode ? "Dark" : "Light"}</span>
        </button>
        <a className="header-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={14} /></a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <motion.div
            className="availability"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="availability-dot" />
            AVAILABLE FOR CREATIVE OPPORTUNITIES
          </motion.div>
          <motion.p
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.6 }}
          >
            INDEPENDENT CREATIVE <span>✳</span> SRI LANKA
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.7 }}
          >
            DESIGNING
            <br />
            IDEAS INTO
            <br />
            <span className="heading-accent">VISUAL</span>{" "}
            <span className="heading-outline">EXPERIENCES.</span>
          </motion.h1>
          <motion.div
            className="hero-bottom"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32, duration: 0.65 }}
          >
            <p>
              I&apos;m Keshma — a creative designer, video editor and digital storyteller
              passionate about transforming ideas into engaging visual experiences.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore my work <ArrowDownRight size={16} />
              </a>
              <a className="button button-quiet" href="#contact">
                Contact me <ArrowUpRight size={15} />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hero-art"
          initial={{ opacity: 0, scale: 0.96, rotate: 1 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: [0.2, 0.7, 0.2, 1] }}
          aria-label="Abstract creative composition"
        >
          <div className="hero-art-glow" />
          <div className="hero-art-grid" />
          <motion.div
            className="orb orb-one"
            animate={{ y: [0, -12, 0], rotate: [0, 9, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="orb orb-two"
            animate={{ y: [0, 14, 0], rotate: [0, -10, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="art-ring art-ring-one" />
          <div className="art-ring art-ring-two" />
          <div className="hero-art-label"><span>01 / 04</span><span>THE CREATIVE MIND</span></div>
          <div className="hero-art-title">IDEAS<br /><i>in motion.</i></div>
          <div className="floating-chip chip-ps"><span>Ps</span> IMAGE MAKING</div>
          <div className="floating-chip chip-ae"><span>Ae</span> MOTION DESIGN</div>
          <div className="floating-chip chip-play"><Play size={12} fill="currentColor" /> STORYTELLING</div>
          <div className="hero-art-bottom"><span>CREATIVE DIRECTION</span><span>COLOMBO, LK</span></div>
          <span className="art-sparkle sparkle-one">✳</span>
          <span className="art-sparkle sparkle-two">✳</span>
        </motion.div>

        <div className="hero-side-note"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></div>
        <div className="hero-index"><span>01</span> — 05</div>
      </section>

      <div className="ticker" aria-label="Creative disciplines">
        <div className="ticker-track">
          {[0, 1].map((repeat) => (
            <div className="ticker-group" key={repeat} aria-hidden={repeat === 1}>
              <span>VISUAL DESIGN</span><i>✳</i><span>VIDEO EDITING</span><i>✳</i>
              <span>STORYTELLING</span><i>✳</i><span>MOTION CULTURE</span><i>✳</i>
              <span>CREATIVE TECHNOLOGY</span><i>✳</i>
            </div>
          ))}
        </div>
      </div>

      <section className="about section-shell section-space" id="about">
        <div className="section-heading">
          <p className="eyebrow"><span>01</span> THE PERSON BEHIND THE PIXELS</p>
          <h2>A LITTLE<br /><span>ABOUT ME.</span></h2>
        </div>
        <div className="about-content">
          <div className="about-portrait">
            <div className="portrait-frame">
              <Image
                className="portrait-image"
                src="/keshma-salgado-portrait.png"
                alt="Portrait of Keshma Eesara Salgado"
                fill
                sizes="(max-width: 760px) 80vw, 400px"
              />
              <div className="portrait-orbit orbit-a" />
              <div className="portrait-orbit orbit-b" />
              <span className="portrait-label">KESHMA · SRI LANKA</span>
              <span className="portrait-caption">DESIGN MEETS STORYTELLING <Sparkles size={13} /></span>
            </div>
            <div className="portrait-stamp"><span>CREATIVE</span><i>✳</i><span>CURIOUS</span></div>
          </div>
          <div className="about-text">
            <span className="about-intro">HELLO, I&apos;M KESHMA <span className="hello-mark">✳</span></span>
            <p className="about-lead">
              I&apos;m Keshma Eesara Salgado, a Software Engineering undergraduate with a
              passion for creative design, video editing, digital storytelling and modern
              visual communication.
            </p>
            <p>
              I enjoy combining creativity and technology to produce engaging digital
              experiences. From video editing and motion graphics to digital content
              creation, I continuously explore new tools and techniques to bring creative
              ideas to life.
            </p>
            <p>
              My technical background also allows me to understand digital platforms,
              user experiences and modern creative workflows.
            </p>
            <motion.div
              className="about-facts"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5 }}
            >
              <div><span className="fact-icon"><Palette size={16} /></span><span>DESIGN + TECHNOLOGY<small>A CREATIVE CROSSOVER</small></span></div>
              <div><span className="fact-icon"><Aperture size={16} /></span><span>BASED IN SRI LANKA<small>INSPIRED BY EVERYWHERE</small></span></div>
              <div><span className="fact-icon"><Sparkles size={16} /></span><span>ALWAYS EXPLORING<small>CURIOUS BY NATURE</small></span></div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="services section-shell section-space" id="services">
        <div className="section-heading section-heading-row">
          <div>
            <p className="eyebrow"><span>02</span> WHAT I BRING TO THE TABLE</p>
            <h2>CREATIVE<br /><span>SERVICES.</span></h2>
          </div>
          <p className="section-aside">A flexible creative toolkit<br />for ideas worth bringing to life.</p>
        </div>
        <div className="service-grid">
          {services.map(({ number, title, description, items, Icon, tone }, index) => (
            <motion.article
              className={`service-card tone-${tone}`}
              key={number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <div className="service-top"><span>{number} / 04</span><span className="service-icon"><Icon size={20} /></span></div>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="service-items">{items.map((item) => <span key={item}>{item}</span>)}</div>
              <div className="service-arrow"><ArrowUpRight size={17} /></div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="work section-shell section-space" id="work">
        <div className="section-heading section-heading-row work-heading">
          <div>
            <p className="eyebrow"><span>03</span> A FEW CREATIVE DIRECTIONS</p>
            <h2>SELECTED<br /><span>WORK.</span></h2>
          </div>
          <p className="section-aside">A window into what I love making.<br />Big ideas, made visual.</p>
        </div>
        <div className="work-notice">
          <Sparkles size={15} />
          <span>PROJECT PREVIEWS — Open a card to explore the direction or watch the linked work.</span>
        </div>
        <div className="filter-list" role="group" aria-label="Filter portfolio projects">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={activeFilter === filter ? "filter-active" : ""}
              aria-pressed={activeFilter === filter}
            >
              {filter}<span>{filter === "All work" ? String(projects.length).padStart(2, "0") : String(projects.filter((project) => project.category === filter).length).padStart(2, "0")}</span>
            </button>
          ))}
        </div>
        <motion.div className="project-grid" layout>
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.article
                className={`project-card project-${project.className}`}
                key={project.number}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, delay: index * 0.035 }}
              >
                <a
                  className="project-link"
                  href={project.href ?? "#contact"}
                  target={project.href ? "_blank" : undefined}
                  rel={project.href ? "noreferrer" : undefined}
                  aria-label={project.href ? `Watch ${project.title} on YouTube` : `Discuss a project like ${project.title}`}
                >
                  <div
                    className="project-image"
                    role="img"
                    aria-label={`Project visual for ${project.title}`}
                    style={{ backgroundImage: `url("${project.image}")` }}
                  >
                    <div className="project-image-overlay" />
                    <span className="project-number">{project.number} / {String(projects.length).padStart(2, "0")}</span>
                    <span className="placeholder-tag">{project.href ? "WATCH ON YOUTUBE" : "CONCEPT PREVIEW"}</span>
                    <div className="project-art-copy">
                      <span>{project.type.toUpperCase()}</span>
                      <strong>{project.className === "campaign" ? <>MAKE<br />A SCENE.</> : project.className === "advertisement" ? <>FORM<br />FOLLOWS<br />FEELING.</> : project.className === "film" ? <>EVERY FRAME<br />TELLS MORE.</> : project.className === "motion" ? <>MOVE<br />WITH INTENT.</> : <>IMAGINE<br />OTHERWISE.</>}</strong>
                    </div>
                    {project.className === "film" && <span className="project-play"><Play size={18} fill="currentColor" /></span>}
                    <span className="project-open"><ArrowUpRight size={18} /></span>
                  </div>
                  <div className="project-meta">
                    <div><h3>{project.title}</h3><span>{project.description}</span></div>
                    <span className="project-category">{project.category}</span>
                  </div>
                </a>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
        <a className="work-foot-link" href="#contact">Have a project in mind? <span>Let&apos;s make it happen <ArrowUpRight size={14} /></span></a>
      </section>

      <section className="case-section" id="case">
        <div className="youtube-highlight section-shell">
          <div className="youtube-highlight-copy">
            <p className="eyebrow"><span>SHORT 01</span> LATEST YOUTUBE WORK</p>
            <h3>THE FORGOTTEN<br /><span>WALLET.</span></h3>
            {/* <a className="youtube-highlight-channel" href="https://www.youtube.com/@case-k2t" target="_blank" rel="noreferrer">
              <CirclePlay size={15} /> <span>CASE</span> STORIES THAT STAY WITH YOU <ArrowUpRight size={13} />
            </a> */}
            <p className="youtube-highlight-description">
              An AI-generated short about a simple choice, a forgotten wallet and the
              value of doing the honest thing.
            </p>
            <a className="button button-light" href={forgottenWalletVideo} target="_blank" rel="noreferrer">
              Watch the Short <ArrowUpRight size={15} />
            </a>
          </div>
          <a
            className="youtube-highlight-card"
            href={forgottenWalletVideo}
            target="_blank"
            rel="noreferrer"
            aria-label="Watch The Forgotten Wallet — Honesty on YouTube"
          >
            <div
              className="youtube-highlight-image"
              style={{ backgroundImage: `url("${forgottenWalletImage}")` }}
            >
              <span className="youtube-highlight-label">AI SHORT · HONESTY</span>
              <span className="youtube-highlight-play"><Play size={20} fill="currentColor" /></span>
              <span className="youtube-highlight-title">THE FORGOTTEN WALLET <i>— HONESTY</i></span>
            </div>
          </a>
        </div>
        <div className="case-inner section-shell">
          <div className="case-copy">
            <p className="eyebrow"><span>04</span> A STORY IN EVERY FRAME</p>
            <div className="case-brand"><span className="case-brand-icon"><CirclePlay size={24} /></span><span>CASE<small>STORIES THAT STAY WITH YOU</small></span></div>
            <h2>THE DETAILS<br />HIDE IN THE<br /><span>DARK.</span></h2>
            <p className="case-description">
              I create video content exploring documented crime and mystery cases,
              combining visual storytelling, research and engaging video presentation.
            </p>
            <a className="button button-light" href="https://www.youtube.com/@case-k2t" target="_blank" rel="noreferrer">
              Visit CASE on YouTube <ArrowUpRight size={15} />
            </a>
          </div>
          <div className="case-visual">
            <div className="case-visual-main">
              <div className="case-visual-glow" />
              <div className="case-film-grain" />
              <span className="case-visual-kicker">CASE FILE NO. 001</span>
              <span className="case-visual-word">UNSOLVED<span>?</span></span>
              <span className="case-visual-bottom">VIDEO THUMBNAIL PLACEHOLDER<br />REPLACE WITH A CASE EPISODE</span>
              <a className="case-play" href="https://www.youtube.com/@case-k2t" target="_blank" rel="noreferrer" aria-label="Watch CASE on YouTube"><Play size={20} fill="currentColor" /></a>
            </div>
            <div className="case-video-strip">
              <div className="case-thumb case-thumb-one"><span>01</span><i>THE<br />UNKNOWN</i><span>THUMBNAIL</span></div>
              <div className="case-thumb case-thumb-two"><span>02</span><i>BEHIND<br />THE FILE</i><span>THUMBNAIL</span></div>
              <div className="case-thumb case-thumb-three"><span>03</span><i>STILL<br />UNSOLVED</i><span>THUMBNAIL</span></div>
              <span className="case-strip-caption">VIDEO PLACEHOLDERS · ADD YOUR EPISODES</span>
            </div>
            <span className="case-visual-note"><Film size={14} /> RESEARCH MEETS STORYTELLING</span>
          </div>
        </div>
      </section>

      <section className="toolkit section-shell section-space">
        <div className="section-heading section-heading-row">
          <div>
            <p className="eyebrow"><span>05</span> TOOLS OF THE TRADE</p>
            <h2>MADE WITH<br /><span>INTENTION.</span></h2>
          </div>
          <p className="section-aside">A growing creative toolkit.<br />The magic is in the making.</p>
        </div>
        <div className="tool-grid">
          {tools.map((tool, index) => (
            <motion.div
              className="tool-card"
              key={tool.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -5 }}
            >
              <span className={`tool-mark ${tool.color}`}>{tool.mark}</span>
              <span className="tool-name">{tool.name}</span>
              <ArrowUpRight size={13} className="tool-arrow" />
            </motion.div>
          ))}
        </div>
        <p className="tool-note"><Blend size={14} /> Tools change. Curiosity stays.</p>
      </section>

      <section className="experience section-shell section-space">
        <div className="section-heading">
          <p className="eyebrow"><span>06</span> EXPERIENCE & EDUCATION</p>
          <h2>GROWING BY<br /><span>DESIGN.</span></h2>
        </div>
        <div className="timeline">
          <article className="timeline-entry">
            <span className="timeline-date">JUNE 2026 — DECEMBER 2026</span>
            <div className="timeline-copy">
              <span className="timeline-type">EXPERIENCE</span>
              <h3>Intern Software Engineer</h3>
              <p className="timeline-org">Intelligent Software Solutions <span>(ISS)</span></p>
              <p className="timeline-description">
                Collaborated with UI/UX developers, implemented frontend interfaces,
                contributed to digital products and supported user experience improvements.
              </p>
            </div>
            <ArrowUpRight className="timeline-arrow" size={18} />
          </article>
          <article className="timeline-entry">
            <span className="timeline-date">UNDERGRADUATE STUDIES</span>
            <div className="timeline-copy">
              <span className="timeline-type">EDUCATION</span>
              <h3>BSc Software Engineering</h3>
              <p className="timeline-org">Cardiff Metropolitan University <span>via ICBT Campus</span></p>
              <p className="timeline-description">
                Building a technical foundation that informs how I think about digital
                experiences, creative tools and the people who use them.
              </p>
            </div>
            <ArrowUpRight className="timeline-arrow" size={18} />
          </article>
        </div>
      </section>

      <section className="contact section-shell section-space" id="contact">
        <div className="contact-top">
          <p className="eyebrow"><span>07</span> GOOD THINGS START WITH A CONVERSATION</p>
          <div className="contact-heading-wrap">
            <h2>HAVE A CREATIVE<br />PROJECT IN <span>MIND?</span></h2>
            <p>Let&apos;s turn your next idea into something visually remarkable.</p>
          </div>
        </div>
        <div className="contact-grid">
          <div className="contact-details">
            <span className="contact-label">SAY HELLO</span>
            <a className="contact-email" href="mailto:keshmasalgado11@gmail.com">
              <span className="contact-email-text">keshmasalgado11<br className="desktop-break" />@gmail.com</span>
              <ArrowUpRight size={18} />
            </a>
            <div className="contact-socials">
              {socialLinks.map(({ name, href, mark }) => (
                <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name}>
                  <span className="social-mark" aria-hidden="true">{mark}</span><span>{name}</span><MoveUpRight size={13} />
                </a>
              ))}
            </div>
            <div className="contact-location"><span className="availability-dot" /> BASED IN SRI LANKA · OPEN TO CREATIVE OPPORTUNITIES</div>
          </div>
          <form className="contact-form" onSubmit={handleContactSubmit}>
            <div className="form-row">
              <label>Your name<input name="name" type="text" placeholder="How should I address you?" autoComplete="name" required /></label>
              <label>Email address<input name="email" type="email" placeholder="you@company.com" autoComplete="email" required /></label>
            </div>
            <label>What are you looking to create?
              <select name="projectType" defaultValue="" required>
                <option value="" disabled>Select a project type</option>
                <option>Graphic design</option>
                <option>Video editing</option>
                <option>Motion graphics</option>
                <option>AI creative production</option>
                <option>Something else</option>
              </select>
            </label>
            <label>A little about your project<textarea name="message" rows={3} placeholder="Tell me what you're imagining..." required /></label>
            <div className="form-submit-row">
              <button className="button button-primary" type="submit">Send an enquiry <ArrowUpRight size={15} /></button>
              <span>Opens a pre-filled message in your email app.</span>
            </div>
            {formMessage && <p className="form-message" role="status"><Check size={14} />{formMessage}</p>}
          </form>
        </div>
      </section>

      <footer className="site-footer section-shell">
        <a className="wordmark footer-wordmark" href="#home" aria-label="Back to top">
          <span className="wordmark-mark"><span className="wordmark-mark-letter">K</span><span className="wordmark-mark-dot">.</span></span>
          <span className="wordmark-copy">KESHMA SALGADO<small>DESIGNING IDEAS INTO VISUAL EXPERIENCES</small></span>
        </a>
        <span className="footer-note">MADE WITH CURIOSITY <span>✳</span> SRI LANKA</span>
        <a href="#home" className="back-top">BACK TO TOP <ArrowUp size={13} /></a>
      </footer>
    </main>
  );
}
