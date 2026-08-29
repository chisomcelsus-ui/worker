import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import './App.css'

// ---------- Data ----------
const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const skills = [
  { name: 'React', icon: '⚛️' },
  { name: 'JavaScript', icon: '🟨' },
  { name: 'HTML5', icon: '🟧' },
  { name: 'CSS3', icon: '🎨' },
  { name: 'Vite', icon: '⚡' },
  { name: 'Node.js', icon: '🟢' },
  { name: 'Git', icon: '🌿' },
  { name: 'UI/UX', icon: '✨' },
]

const projects = [
  {
    title: 'Project One',
    description: 'A modern web application built with React and Vite. This card describes a project you can customize with your own work.',
    tech: ['React', 'Vite', 'CSS'],
    link: '#',
    repo: '#',
  },
  {
    title: 'Project Two',
    description: 'A responsive dashboard with real-time data visualization and a clean, accessible interface.',
    tech: ['JavaScript', 'Node.js', 'Chart.js'],
    link: '#',
    repo: '#',
  },
  {
    title: 'Project Three',
    description: 'A landing page with smooth animations, built for performance and conversion.',
    tech: ['HTML', 'CSS', 'GSAP'],
    link: '#',
    repo: '#',
  },
]

const socials = [
  { name: 'GitHub', id: 'github-icon', href: '#' },
  { name: 'X', id: 'x-icon', href: '#' },
  { name: 'Bluesky', id: 'bluesky-icon', href: '#' },
  { name: 'Discord', id: 'discord-icon', href: '#' },
]

// ---------- Navbar ----------
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#home" className="logo">
          <span className="logo-mark">M</span>
          <span className="logo-text">yPortfolio</span>
        </a>

        <button
          className={`hamburger ${open ? 'active' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span></span><span></span><span></span>
        </button>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#contact" className="btn nav-cta">Hire Me</a>
        </nav>
      </div>
    </header>
  )
}

// ---------- Hero ----------
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>
      <div className="container hero-inner">
        <div className="hero-text">
          <p className="hero-greet">👋 Hello, I am</p>
          <h1 className="hero-name">Your Name</h1>
          <h2 className="hero-role">Frontend Developer</h2>
          <p className="hero-desc">
            I craft fast, accessible, and beautiful web experiences. Turning ideas
            into polished digital products with modern tools.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn">View My Work</a>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
          </div>
          <div className="hero-socials">
            {socials.map((s) => (
              <a key={s.name} href={s.href} className="social-link" aria-label={s.name}>
                <svg className="icon"><use href={`/icons.svg#${s.id}`} /></svg>
              </a>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-img-wrap">
            <img src={heroImg} alt="Developer illustration" />
            <div className="hero-badge tech-badge">⚛️ React</div>
<div className="hero-badge code-badge">{'</>'} Code</div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ---------- About ----------
function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <p className="section-tag">About Me</p>
        <h2 className="section-title">A little about myself</h2>
        <p className="section-subtitle">
          I'm a creative developer passionate about building intuitive interfaces
          and solving real-world problems through code.
        </p>
        <div className="about-grid">
          <div className="about-card">
            <h3>💡 What I do</h3>
            <p>
              I design and develop responsive web applications with a strong focus
              on user experience, performance, and clean, maintainable code.
            </p>
          </div>
          <div className="about-card">
            <h3>🎯 My mission</h3>
            <p>
              To build digital products that are not only functional but delightful
              to use — bridging the gap between design and technology.
            </p>
          </div>
          <div className="about-card">
            <h3>🚀 Currently</h3>
            <p>
              Exploring React, modern tooling like Vite, and always learning new
              technologies to stay ahead of the curve.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ---------- Skills ----------
function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="container">
        <p className="section-tag">My Skills</p>
        <h2 className="section-title">Technologies I work with</h2>
        <p className="section-subtitle">A few of the tools and languages I use to bring ideas to life.</p>
        <div className="skills-grid">
          {skills.map((s) => (
            <div className="skill-card" key={s.name}>
              <span className="skill-icon">{s.icon}</span>
              <span className="skill-name">{s.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ---------- Projects ----------
function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="container">
        <p className="section-tag">My Work</p>
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">
          A selection of projects I've built. Click to view the live demo or source code.
        </p>
        <div className="projects-grid">
          {projects.map((p) => (
            <div className="project-card" key={p.title}>
              <div className="project-thumb">
                <span className="project-thumb-text">{p.title}</span>
              </div>
              <div className="project-body">
                <h3>{p.title}</h3>
                <p className="project-desc">{p.description}</p>
                <div className="project-tech">
                  {p.tech.map((t) => <span key={t} className="tech-pill">{t}</span>)}
                </div>
                <div className="project-links">
                  <a href={p.link} className="link" target="_blank" rel="noreferrer">🔗 Live Demo</a>
                  <a href={p.repo} className="link" target="_blank" rel="noreferrer">💻 Source</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ---------- Contact ----------
function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`)
    window.location.href = `mailto:your@email.com?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section className="contact" id="contact">
      <div className="container">
        <p className="section-tag">Contact</p>
        <h2 className="section-title">Get in touch</h2>
        <p className="section-subtitle">
          Have a project in mind or just want to say hi? Send me a message and I'll get back to you.
        </p>
        <div className="contact-grid">
          <div className="contact-info">
            <h3>Let's work together</h3>
            <p>I'm open to freelance projects, collaborations, and full-time opportunities.</p>
            <a href="mailto:your@email.com" className="contact-email">📧 your@email.com</a>
            <div className="contact-socials">
              {socials.map((s) => (
                <a key={s.name} href={s.href} className="social-link" aria-label={s.name}>
                  <svg className="icon"><use href={`/icons.svg#${s.id}`} /></svg>
                </a>
              ))}
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Name
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Your name"
              />
            </label>
            <label>
              Email
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="you@email.com"
              />
            </label>
            <label>
              Message
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows="5"
                placeholder="Tell me about your project..."
              ></textarea>
            </label>
            <button type="submit" className="btn">Send Message</button>
            {sent && <p className="form-success">✅ Opening your email client to send the message!</p>}
          </form>
        </div>
      </div>
    </section>
  )
}

// ---------- Footer ----------
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>© {new Date().getFullYear()} Your Name. Built with React & Vite.</p>
      </div>
    </footer>
  )
}

// ---------- App ----------
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
