import { useEffect, useRef, useState } from 'react'
import AmbientDots from './AmbientDots.jsx'
import { about, education, projects, site } from './content.js'
import HeroBackground from './HeroBackground.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import WorkModal from './WorkModal.jsx'

const currentYear = new Date().getFullYear()

function OptionalLink({ href, children, ...props }) {
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" {...props}>
      {children}
    </a>
  ) : (
    <span {...props}>{children}</span>
  )
}

const NOTE_DURATION = 3000

const navLinks = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const headerRef = useRef(null)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    if (!isMenuOpen) return undefined

    const close = () => setIsMenuOpen(false)
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        close()
        menuButtonRef.current.focus()
      }
    }
    const closeOnOutsidePress = (event) => {
      if (!headerRef.current.contains(event.target)) close()
    }
    const desktopQuery = window.matchMedia('(min-width: 45.0625rem)')

    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOnOutsidePress)
    desktopQuery.addEventListener('change', close)

    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOnOutsidePress)
      desktopQuery.removeEventListener('change', close)
    }
  }, [isMenuOpen])

  return (
    <header className="site-header" ref={headerRef}>
      <div className="container site-header__inner">
        <a className="site-header__name" href="#top">
          {site.name}
        </a>
        <div className="site-header__actions">
          <ThemeToggle />
          <button
            className="menu-toggle"
            type="button"
            ref={menuButtonRef}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="site-menu"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d={isMenuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
            </svg>
          </button>
          <nav className={`site-header__menu${isMenuOpen ? ' site-header__menu--open' : ''}`} id="site-menu" aria-label="Main">
            <ul className="site-nav">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={() => setIsMenuOpen(false)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <HeroBackground />
      <div className="hero__content container">
        <p className="hero__meta">
          {site.role} <span aria-hidden="true">/</span> {site.location}
        </p>
        <h1 className="hero__headline">{site.headline}</h1>
        <div className="hero__footer">
          <p className="hero__intro">{site.intro}</p>
          <div className="hero__actions">
            <a className="button button--primary" href="#work">
              See the work
            </a>
            <a className="button" href="#contact">
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Work() {
  const [selectedIndex, setSelectedIndex] = useState(null)

  return (
    <section className="section container" id="work" aria-labelledby="work-title">
      <div className="section__heading">
        <h2 id="work-title">Work</h2>
        <p>{String(projects.length).padStart(2, '0')} roles</p>
      </div>
      <ul className="work-grid">
        {projects.map((project, index) => (
          <li className="project" key={index}>
            <button className="project__link" type="button" aria-haspopup="dialog" onClick={() => setSelectedIndex(index)}>
              <span className={`project__image project__image--${project.tint}`} aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="project__details">
                <span className="project__title">{project.title}</span>
                <span className="project__meta">
                  {project.year}
                  {project.location && (
                    <>
                      {" "}
                      <span aria-hidden="true">/</span> {project.location}
                    </>
                  )}
                </span>
              </span>
              <span className="project__summary">{project.summary}</span>
              <span className="project__more">View details</span>
            </button>
          </li>
        ))}
      </ul>
      {selectedIndex !== null && (
        <WorkModal
          project={projects[selectedIndex]}
          number={String(selectedIndex + 1).padStart(2, '0')}
          onClose={() => setSelectedIndex(null)}
        />
      )}
    </section>
  )
}

function spokePoint(index, count) {
  const angle = ((index * 360) / count - 60) * (Math.PI / 180)
  return { x: 50 + 36 * Math.cos(angle), y: 50 + 36 * Math.sin(angle) }
}

const [hub, ...spokes] = about.skills
const points = spokes.map((_, index) => spokePoint(index, spokes.length))

function SkillHub() {
  return (
    <div className="skill-hub">
      <AmbientDots variant="twinkle" count={24} />
      <svg className="skill-hub__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {points.map((point, index) => (
          <line key={index} x1="50" y1="50" x2={point.x} y2={point.y} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      <AmbientDots variant="signal" count={points.length} points={points} />
      <ul aria-label="Skills">
        <li className="skill-hub__skill" style={{ left: '50%', top: '50%' }}>
          <img src={`skills/${hub.icon}`} alt={hub.name} title={hub.name} />
        </li>
        {spokes.map((skill, index) => (
          <li className="skill-hub__skill" key={skill.name} style={{ left: `${points[index].x}%`, top: `${points[index].y}%` }}>
            <img src={`skills/${skill.icon}`} alt={skill.name} title={skill.name} />
          </li>
        ))}
      </ul>
    </div>
  )
}

function About() {
  return (
    <section className="section container" id="about" aria-labelledby="about-title">
      <div className="section__heading">
        <h2 id="about-title">About</h2>
      </div>
      <div className="about">
        <div>
          <p className="about__statement">
            <span className="about__lead">{about.lead}</span> <span className="about__body">{about.body}</span>
          </p>
          <a className="button about__resume" href={site.resume} target="_blank" rel="noreferrer">
            View resume
          </a>
        </div>
        <SkillHub />
      </div>
    </section>
  )
}

function Education() {
  return (
    <section className="section container" id="education" aria-labelledby="education-title">
      <div className="section__heading">
        <h2 id="education-title">Education</h2>
      </div>
      <ul>
        {education.map((entry) => (
          <li className="education__entry" key={`${entry.degree}-${entry.school}`}>
            <div>
              <h3 className="education__degree">{entry.degree}</h3>
              <p className="education__school">{entry.school}</p>
              <dl className="education__fields">
                {entry.major && (
                  <div>
                    <dt>Major</dt>
                    <dd>{entry.major}</dd>
                  </div>
                )}
                {entry.minor && (
                  <div>
                    <dt>Minor</dt>
                    <dd>{entry.minor}</dd>
                  </div>
                )}
                {entry.gpa && (
                  <div>
                    <dt>GPA</dt>
                    <dd>{entry.gpa}</dd>
                  </div>
                )}
              </dl>
            </div>
            <p className="education__dates">{entry.dates}</p>
            {entry.transcript && (
              <div className="education__transcript">
                <a className="button" href={entry.transcript} target="_blank" rel="noreferrer">
                  View transcript
                </a>
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}

function Contact() {
  const [copyNote, setCopyNote] = useState('')
  const noteTimer = useRef(null)

  useEffect(() => () => clearTimeout(noteTimer.current), [])

  const copyEmail = async () => {
    let note = 'Email copied to clipboard'
    try {
      await navigator.clipboard.writeText(site.email)
    } catch {
      note = "Couldn't copy the email. Please copy it by hand."
    }
    setCopyNote(note)
    clearTimeout(noteTimer.current)
    noteTimer.current = setTimeout(() => setCopyNote(''), NOTE_DURATION)
  }

  return (
    <footer className="contact" id="contact">
      <AmbientDots className="contact__dots" variant="twinkle" count={60} />
      <div className="container">
        <h2 className="contact__title">Have something in mind?</h2>
        <button className="contact__email" type="button" title="Copy email" onClick={copyEmail}>
          {site.email}
        </button>
        <p className="contact__note" role="status">
          {copyNote}
        </p>
        <div className="contact__footer">
          <ul className="contact__socials">
            {site.socials.map((social) => (
              <li key={social.label}>
                <OptionalLink href={social.href}>{social.label}</OptionalLink>
              </li>
            ))}
          </ul>
          <p>
            &copy; {currentYear} {site.name}
          </p>
        </div>
      </div>
    </footer>
  )
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <About />
        <Education />
      </main>
      <Contact />
    </>
  )
}

export default App
