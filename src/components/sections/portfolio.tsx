"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Code2,
  Database,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/animations/reveal";
import { AnalyticsSkillsSection } from "@/components/analytics/analytics-skills-section";
import { ContactForm } from "@/components/contact/contact-form";
import { SiteHeader } from "@/components/layout/site-header";
import { MiniChart } from "@/components/projects/mini-chart";
import { SectionHeading } from "@/components/ui/section-heading";
import { analyticsProjects } from "@/data/analytics-projects";
import { certifications } from "@/data/certifications";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { animatedTitles, profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { dotnetSkills, phpSkills, skillGroups } from "@/data/skills";

const allSkillCategories = ["All", ...skillGroups.map((group) => group.shortName)];

export default function Portfolio() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [skillCategory, setSkillCategory] = useState("All");
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => setTitleIndex((current) => (current + 1) % animatedTitles.length), 2400);
    return () => window.clearInterval(timer);
  }, [reduced]);

  useEffect(() => {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--scroll-progress", String(max > 0 ? window.scrollY / max : 0));
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const visibleGroups = skillCategory === "All" ? skillGroups : skillGroups.filter((group) => group.shortName === skillCategory);
  return (
    <div className="site-shell">
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="scroll-progress" aria-hidden="true" />
      <SiteHeader />

      <main id="main">
        <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-orb hero-orb-one" aria-hidden="true" />
          <div className="hero-orb hero-orb-two" aria-hidden="true" />
          <div className="hero-copy">
            <motion.div className="hero-kicker" initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <span className="status-dot" /> KARACHI, PAKISTAN <span className="kicker-divider">/</span> SOFTWARE + DATA
            </motion.div>
            <motion.h1 id="hero-title" initial={reduced ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}>
              ENGINEERING<br />SOFTWARE.<br /><span>ANALYZING DATA.</span><br />BUILDING THE FUTURE.
            </motion.h1>
            <div className="hero-name-row">
              <span className="hero-rule" />
              <p>MUHAMMAD OWAIS KHAN</p>
            </div>
            <p className="hero-professional-title">{profile.title}</p>
            <div className="role-line" aria-live="polite"><span className="role-label">I work across</span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={titleIndex} className="rotating-title" initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? undefined : { opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>{animatedTitles[titleIndex]}</motion.span>
              </AnimatePresence>
              <ChevronDown className="role-chevron" size={15} aria-hidden="true" />
            </div>
            <p className="hero-description">{profile.tagline}</p>
            <p className="hero-subdescription">{profile.summary}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowRight size={16} /></a>
              <a className="button button-quiet" href="/cv/muhammad-owais-khan-cv.pdf" download><Download size={15} /> Download CV</a>
              <a className="button button-secondary" href="#contact">Let&apos;s connect <ArrowUpRight size={15} /></a>
            </div>
            <a className="hero-scroll" href="#about"><span className="scroll-icon"><ArrowDown size={14} /></span><span>SCROLL TO EXPLORE</span></a>
          </div>
          <motion.div className="hero-portrait-wrap" initial={reduced ? false : { opacity: 0, scale: 0.94, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}>
            <div className="portrait-arc arc-one" aria-hidden="true" /><div className="portrait-arc arc-two" aria-hidden="true" />
            <div className="portrait-frame"><Image src="/images/owais-khan.png" alt="Portrait of Muhammad Owais Khan" width={800} height={1080} priority sizes="(max-width: 700px) 70vw, 36vw" /></div>
            <div className="portrait-label"><span className="portrait-label-mark">MOK</span><span><strong>Software engineer</strong><small>Curious by default.</small></span><span className="portrait-live"><i /></span></div>
            <div className="hero-float-card float-card-top"><span className="float-icon"><Code2 size={14} /></span><span><small>BUILD MODE</small><strong>PRODUCT × ENGINEERING</strong></span></div>
            <div className="hero-float-card float-card-bottom"><span className="float-icon float-icon-violet"><BarChart3 size={14} /></span><span><small>DATA MODE</small><strong>FIND THE SIGNAL</strong></span></div>
            <span className="portrait-coordinate">24°51&apos; N &nbsp; 67°00&apos; E</span>
          </motion.div>
          <div className="hero-bottom-note"><span>01 / 13</span><span>SOFTWARE ENGINEERING <i /> DATA ANALYTICS</span><a href="#about" aria-label="Scroll to About section"><ArrowDown size={15} /></a></div>
        </section>

        <section className="about section-wrap" id="about">
          <Reveal><SectionHeading index="01" eyebrow="A little about me" title={<>Software engineering<br /><span>meets data intelligence.</span></>} /></Reveal>
          <div className="about-layout">
            <Reveal className="about-image-col"><div className="about-image-frame"><Image src="/images/owais-khan.png" alt="Muhammad Owais Khan, software engineer" width={800} height={1080} sizes="(max-width: 760px) 72vw, 28vw" /><span className="image-corner image-corner-a" /><span className="image-corner image-corner-b" /><span className="image-tag">M. OWAIS KHAN <i>·</i> 2026</span></div><div className="image-caption"><span>THE PERSON BEHIND THE BUILDS</span><span>24.8607° N, 67.0011° E</span></div></Reveal>
            <Reveal className="about-copy" delay={0.1}>
              <p className="about-lead">I&apos;m drawn to the space where <em>thoughtful software</em> meets useful information.</p>
              <p className="body-copy">{profile.summary} I enjoy turning an idea into a practical product, then learning from the signals inside it.</p>
              <p className="body-copy body-copy-muted">I speak Urdu natively and English fluently, and I&apos;m open to remote and on-site full stack developer roles.</p>
              <div className="about-facts"><div><span className="fact-mark"><Code2 size={16} /></span><span><small>FOCUS</small><strong>Software &amp; data</strong></span></div><div><span className="fact-mark fact-mark-purple"><Sparkles size={16} /></span><span><small>APPROACH</small><strong>Build, learn, refine</strong></span></div></div>
              <div className="about-links"><a className="text-link" href="/cv/muhammad-owais-khan-cv.pdf" download>Download CV <Download size={14} /></a><a className="social-link" href={profile.githubUrl} target="_blank" rel="noreferrer"><Github size={15} /> GitHub <ArrowUpRight size={13} /></a></div>
              <p className="verification-note"><span /> Work dates are not listed in the supplied CV.</p>
            </Reveal>
          </div>
        </section>

        <section className="skills-section section-wrap" id="skills">
          <Reveal><SectionHeading index="02" eyebrow="Tools of the trade" title={<>A broad toolkit.<br /><span>Always learning.</span></>} body="Technology areas from the supplied CV and portfolio brief. Proficiency levels are intentionally not claimed." /></Reveal>
          <Reveal className="skill-filter" delay={0.08}>
            <div className="filter-label">EXPLORE BY AREA <span>({skillGroups.reduce((sum, group) => sum + group.skills.length, 0)} technologies)</span></div>
            <div className="filter-buttons" role="group" aria-label="Filter technical skills">
              {allSkillCategories.map((category) => <button key={category} className={skillCategory === category ? "filter-chip active" : "filter-chip"} type="button" onClick={() => setSkillCategory(category)} aria-pressed={skillCategory === category}>{category}</button>)}
            </div>
          </Reveal>
          <div className="skill-grid">
            <AnimatePresence mode="popLayout">
              {visibleGroups.map((group, index) => <motion.article className="skill-card" key={group.name} layout initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.28, delay: index * 0.035 }}>
                <div className="skill-card-top"><span className="skill-number">0{skillGroups.indexOf(group) + 1}</span><span className="skill-count">{String(group.skills.length).padStart(2, "0")} ITEMS</span></div>
                <h3>{group.name}</h3><div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                <div className="skill-card-footer"><span className="status-ring" /> Level not yet verified</div>
              </motion.article>)}
            </AnimatePresence>
          </div>
          <Reveal className="specialty-row" delay={0.16}>
            <div className="specialty-panel"><div className="specialty-icon"><Code2 size={18} /></div><div className="specialty-content"><p className="eyebrow">SPECIALTY TRACK 01</p><h3>PHP development</h3><div className="inline-tags">{phpSkills.map((skill) => <span key={skill}>{skill}</span>)}</div></div></div>
            <div className="specialty-panel"><div className="specialty-icon specialty-icon-lilac"><Database size={18} /></div><div className="specialty-content"><p className="eyebrow">SPECIALTY TRACK 02</p><h3>C# / .NET development</h3><div className="inline-tags">{dotnetSkills.map((skill) => <span key={skill}>{skill}{skill === "ASP.NET Core" && <small> · learning</small>}</span>)}</div></div></div>
          </Reveal>
        </section>

        <AnalyticsSkillsSection />

        <section className="experience-section section-wrap" id="experience">
          <Reveal><SectionHeading index="04" eyebrow="Professional experience" title={<>Good work is built<br /><span>with good teams.</span></>} body="Responsibilities are summarized from the supplied CV. Employment dates were not included." /></Reveal>
          <div className="experience-list">
            {experience.map((item, index) => <Reveal key={item.company} delay={index * 0.045}><article className="experience-row"><div className="experience-index"><span>0{index + 1}</span><i /></div><div className="experience-company"><p>{item.type === "Independent" ? "INDEPENDENT" : "FULL STACK DEVELOPMENT"}</p><h3>{item.company}</h3></div><div className="experience-role"><span>{item.role}</span><small>{item.summary}</small></div><div className="experience-arrow"><ArrowUpRight size={17} /></div></article></Reveal>)}
          </div>
        </section>

        <section className="projects-section section-wrap" id="projects">
          <Reveal><SectionHeading index="05" eyebrow="Selected software work" title={<>Products with purpose.<br /><span>Systems with a pulse.</span></>} body="Selected products and their described features are based on the supplied CV." /></Reveal>
          <div className="project-grid">
            {projects.map((project, index) => <Reveal key={project.number} delay={index * 0.06}><article className={`project-card project-${project.color}`}>
              <div className="project-art"><div className="project-art-grid" /><div className="project-window"><div className="window-bar"><i /><i /><i /><span>{project.category.toUpperCase()}</span></div><div className="project-window-body"><div className="project-side-lines"><i /><i /><i /><i /></div><div className="project-surface"><div className="surface-top"><span /><i /><i /></div><div className="surface-graph"><MiniChart kind={index === 0 ? "line" : index === 1 ? "bars" : index === 2 ? "wave" : "dots"} /></div><div className="surface-cards"><i /><i /><i /></div></div></div></div><span className="project-art-index">{project.number}</span></div>
              <div className="project-info"><div className="project-title-row"><div><p className="eyebrow">{project.category}</p><h3>{project.name}</h3></div><span className="project-open" aria-hidden="true"><ArrowUpRight size={17} /></span></div><div className="project-stack">{project.stack.map((technology) => <span key={technology}>{technology}</span>)}</div><p className="project-note">{project.description}</p></div>
            </article></Reveal>)}
          </div>
        </section>

        <section className="analytics-projects-section section-wrap" id="analytics-projects">
          <Reveal><div className="analytics-projects-header"><SectionHeading index="06" eyebrow="Data lab · concept shelf" title={<>Questions worth<br /><span>exploring.</span></>} body="A starting set of analytics project ideas. These are templates, not completed projects." /><div className="template-stamp"><span><Sparkles size={17} /></span><strong>IDEAS<br />ONLY</strong></div></div></Reveal>
          <div className="analytics-project-grid">
            {analyticsProjects.map((project, index) => <Reveal key={project.number} delay={index * 0.04}><article className="idea-card"><div className="idea-visual"><MiniChart kind={project.visual} /><span className="idea-index">IDEA / {project.number}</span><span className="idea-stamp">TEMPLATE</span></div><div className="idea-content"><p className="eyebrow">PROJECT IDEA</p><h3>{project.name}</h3><p>{project.description}</p><div className="idea-stack">{project.stack.map((technology) => <span key={technology}>{technology}</span>)}</div></div></article></Reveal>)}
          </div>
        </section>

        <section className="services-section section-wrap" id="services">
          <Reveal><SectionHeading index="07" eyebrow="Ways I can contribute" title={<>Make the next<br /><span>thing work better.</span></>} body="Development and analytics service areas from the portfolio brief. Specific scope and delivery fit are agreed project by project." /></Reveal>
          <div className="service-columns">
            <Reveal className="service-panel"><div className="service-panel-heading"><span className="service-icon"><Code2 size={19} /></span><div><p className="eyebrow">01 / ENGINEERING</p><h3>Software development</h3></div></div><div className="service-list">{["Full stack web development", "React development", "PHP backend development", "C# / .NET development", "Flutter mobile development", "Python backend development", "REST API development"].map((service) => <div key={service}><span>{service}</span><ArrowUpRight size={15} /></div>)}</div><p className="service-footnote">ASP.NET Core is listed as a learning area in the supplied brief.</p></Reveal>
            <Reveal className="service-panel service-panel-data" delay={0.1}><div className="service-panel-heading"><span className="service-icon service-icon-data"><BarChart3 size={19} /></span><div><p className="eyebrow">02 / ANALYTICS</p><h3>Data &amp; insight</h3></div></div><div className="service-list">{["Data analysis", "Python data processing", "SQL database analysis", "Data cleaning", "Data visualization", "Power BI dashboards", "Excel reporting", "Business intelligence"].map((service) => <div key={service}><span>{service}</span><ArrowUpRight size={15} /></div>)}</div><p className="service-footnote">Scope is shaped around each project and verified capabilities.</p></Reveal>
          </div>
        </section>

        <section className="credentials-section section-wrap" id="education">
          <Reveal><SectionHeading index="08" eyebrow="Learning & credentials" title={<>Built on a foundation<br /><span>of curiosity.</span></>} /></Reveal>
          <div className="credentials-grid"><Reveal className="credentials-column"><div className="subsection-heading"><span className="subsection-icon"><GraduationCap size={17} /></span><div><p className="eyebrow">EDUCATION</p><h3>Academic background</h3></div></div>{education.map((item) => <article className="education-item" key={item.institution}><span className="education-period">{item.period}</span><div><h4>{item.title}</h4><p>{item.institution}</p>{item.details.length > 0 && <div className="course-list">{item.details.map((detail) => <span key={detail}>{detail}</span>)}</div>}</div></article>)}</Reveal>
            <Reveal className="credentials-column cert-column" delay={0.08}><div className="subsection-heading"><span className="subsection-icon subsection-icon-cert"><Sparkles size={17} /></span><div><p className="eyebrow">CERTIFICATIONS</p><h3>Selected credentials</h3></div></div>{certifications.map((cert) => <article className="cert-card" key={cert.title}><span className="cert-seal"><Check size={15} /></span><div><h4>{cert.title}</h4><p>{cert.issuer}</p><small>{cert.note}</small></div><ArrowUpRight size={15} className="cert-arrow" /></article>)}</Reveal>
          </div>
        </section>

        <section className="journey-section section-wrap" id="journey">
          <Reveal><SectionHeading index="09" eyebrow="Professional journey" title={<>From foundations<br /><span>to what&apos;s next.</span></>} body="An education timeline based on the years provided. Professional role dates were not supplied." /></Reveal>
          <div className="journey-track">{education.slice().reverse().map((item, index) => <Reveal className="journey-stop" key={item.institution} delay={index * 0.08}><div className="journey-node"><span>{index === 2 ? <GraduationCap size={15} /> : <BriefcaseBusiness size={15} />}</span></div><p className="journey-year">{item.period}</p><h3>{item.title}</h3><p className="journey-org">{item.institution}</p><span className="journey-type">EDUCATION</span></Reveal>)}<Reveal className="journey-stop journey-stop-current" delay={0.25}><div className="journey-node"><span><Sparkles size={15} /></span></div><p className="journey-year">NOW</p><h3>Build what&apos;s next</h3><p className="journey-org">Software engineering · data analytics</p><span className="journey-type">IN PROGRESS</span></Reveal></div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-orbit contact-orbit-one" aria-hidden="true" /><div className="contact-orbit contact-orbit-two" aria-hidden="true" />
          <Reveal className="contact-heading"><div className="section-index"><span>10</span><i /></div><p className="eyebrow">Start a conversation</p><h2>Have a good<br /><span>problem to solve?</span></h2><p className="section-intro">Tell me a little about it. I&apos;d like to hear what you&apos;re working on.</p><div className="contact-details"><a href={`mailto:${profile.email}`}><Mail size={16} /><span><small>EMAIL</small>{profile.email}</span><ArrowUpRight size={14} /></a><a href={`tel:${profile.phoneLink}`}><Phone size={16} /><span><small>PHONE</small>{profile.phone}</span><ArrowUpRight size={14} /></a><div><MapPin size={16} /><span><small>BASED IN</small>{profile.location}</span></div></div><div className="contact-socials"><a href={profile.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={16} /></a>{profile.linkedinUrl && <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={16} /></a>}<span>GITHUB · {profile.githubName} <i /> LINKEDIN · {profile.linkedinLabel}</span></div></Reveal>
          <Reveal className="contact-form-wrap" delay={0.12}><ContactForm /></Reveal>
        </section>
      </main>

      <footer className="site-footer"><div className="footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark">O<span>.</span></span><span className="brand-text">OWAIS KHAN<span>SOFTWARE · DATA · PRODUCT</span></span></a><p>Building intelligent applications.<br />Finding clarity in data.</p><a className="footer-back-top" href="#home">BACK TO TOP <ArrowUpRight size={14} /></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} MUHAMMAD OWAIS KHAN</span><span>DESIGNED WITH INTENTION <i /> KARACHI, PK</span><span>ENGINEERING × INSIGHT</span></div></footer>
    </div>
  );
}
