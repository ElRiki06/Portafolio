import { useEffect, useRef, useState } from 'react'
import { Link, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import { profile, projects, ui } from './data'
import type { Locale, Project } from './data'

const STORAGE = {
  locale: 'jra-portfolio-locale',
  consent: 'jra-portfolio-optional-content-consent',
}

function getInitialLocale(): Locale {
  try {
    return localStorage.getItem(STORAGE.locale) === 'en' ? 'en' : 'es'
  } catch {
    return 'es'
  }
}

function getInitialConsent(): 'accepted' | 'rejected' | null {
  try {
    const value = localStorage.getItem(STORAGE.consent)
    return value === 'accepted' || value === 'rejected' ? value : null
  } catch {
    return null
  }
}

function usePageMetadata(locale: Locale, title?: string) {
  useEffect(() => {
    document.documentElement.lang = locale
    document.title = title
      ? `${title} — ${profile.name}`
      : `${profile.name} — ${locale === 'es' ? 'Desarrollador Frontend' : 'Frontend Developer'}`
  }, [locale, title])
}

function ScrollReset() {
  const location = useLocation()
  useEffect(() => {
    if (location.hash) {
      const targetId = decodeURIComponent(location.hash.slice(1))
      requestAnimationFrame(() => document.getElementById(targetId)?.scrollIntoView({ behavior: 'instant', block: 'start' }))
      return
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname, location.hash])
  return null
}

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="icon-arrow">
      {diagonal ? <path d="M5 15 15 5M6 5h9v9" /> : <path d="M3 10h13M11 5l5 5-5 5" />}
    </svg>
  )
}

function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link className={`brand${light ? ' brand-light' : ''}`} to="/" aria-label={`${profile.name} — inicio`}>
      <span className="brand-mark" aria-hidden="true">JR<span>/</span>A</span>
      <span className="brand-name">JOSÉ RICARDO<br />AGUILAR VALDEZ</span>
    </Link>
  )
}

function Header({ locale, onLocaleChange }: { locale: Locale; onLocaleChange: (next: Locale) => void }) {
  const t = ui[locale]
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  useEffect(() => setMenuOpen(false), [location.pathname])

  const navItems = [
    { label: t.nav.home, href: '/' },
    { label: t.nav.work, href: '/#proyectos' },
    { label: t.nav.about, href: '/#sobre-mi' },
    { label: t.nav.contact, href: '/#contacto' },
  ]

  function jumpTo(href: string) {
    setMenuOpen(false)
    if (!href.includes('#')) return
    const [, id] = href.split('#')
    if (location.pathname !== '/') {
      window.location.assign(href)
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand />
        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label={locale === 'es' ? 'Navegación principal' : 'Main navigation'}>
          {navItems.map((item) => item.href === '/' ? (
            <Link key={item.href} to="/" onClick={() => setMenuOpen(false)}>{item.label}</Link>
          ) : (
            <a key={item.href} href={item.href} onClick={(event) => { event.preventDefault(); jumpTo(item.href) }}>{item.label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="language-switch" type="button" aria-label={t.language} onClick={() => onLocaleChange(locale === 'es' ? 'en' : 'es')}>
            <span className={locale === 'es' ? 'selected' : ''}>ES</span><span className="language-sep">/</span><span className={locale === 'en' ? 'selected' : ''}>EN</span>
          </button>
          <a className="header-cv" href={locale === 'es' ? profile.cvSpanish : profile.cvEnglish} download>
            <span>{t.downloadCv}</span><ArrowIcon diagonal />
          </a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? (locale === 'es' ? 'Cerrar menú' : 'Close menu') : (locale === 'es' ? 'Abrir menú' : 'Open menu')} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            <span /><span />
          </button>
        </div>
      </div>
    </header>
  )
}

function ArcCarousel({ locale }: { locale: Locale }) {
  const t = ui[locale]
  const list = projects[locale]
  const [active, setActive] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const touchStart = useRef<number | null>(null)

  function change(index: number) {
    setActive((index + list.length) % list.length)
    setFlipped(false)
  }

  function onTouchStart(event: React.TouchEvent<HTMLDivElement>) {
    touchStart.current = event.changedTouches[0]?.clientX ?? null
  }

  function onTouchEnd(event: React.TouchEvent<HTMLDivElement>) {
    const start = touchStart.current
    const end = event.changedTouches[0]?.clientX
    touchStart.current = null
    if (start === null || end === undefined) return
    if (start - end > 45) change(active + 1)
    if (end - start > 45) change(active - 1)
  }

  return (
    <div className="project-orbit" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <div className="orbit-arc" aria-hidden="true" />
      <div className="orbit-track" aria-label={locale === 'es' ? 'Carrusel de proyectos' : 'Project carousel'}>
        {list.map((project, index) => {
          const offset = ((index - active + list.length + Math.floor(list.length / 2)) % list.length) - Math.floor(list.length / 2)
          const cardActive = index === active
          return (
            <article key={project.slug} className={`orbit-card orbit-card-${offset}${cardActive ? ' is-active' : ''}${cardActive && flipped ? ' is-flipped' : ''}`} style={{ '--project-accent': project.accent } as React.CSSProperties}>
              <div className="orbit-card-inner">
                <div className="orbit-face orbit-front" aria-hidden={cardActive && flipped} inert={cardActive && flipped}>
                  <button className="orbit-select" type="button" onClick={() => change(index)} aria-label={`${locale === 'es' ? 'Seleccionar' : 'Select'} ${project.shortName}`} aria-pressed={cardActive}>
                    <span className="orbit-art">
                      {project.image ? <img src={project.image} alt={project.imageAlt} loading="lazy" /> : <span className={`margarita-mark project-mark-${project.slug}`} aria-hidden="true">{project.slug === 'margaritas-cafe' ? <>M<span>’</span>C</> : 'CA'}</span>}
                      <span className="orbit-index">0{index + 1}</span>
                    </span>
                    <span className="orbit-project-name">{project.shortName}</span>
                    <span className="orbit-project-type">{project.category}</span>
                  </button>
                  <div className="orbit-actions">
                    <Link className="orbit-open" to={`/proyectos/${project.slug}`}>{t.openProject}<ArrowIcon diagonal /></Link>
                    <button className="orbit-flip" type="button" onClick={() => { setActive(index); setFlipped(true) }} aria-label={`${t.flipCard}: ${project.shortName}`}>{t.flipCard}</button>
                  </div>
                </div>
                <div className="orbit-face orbit-back" aria-hidden={!cardActive || !flipped} inert={!cardActive || !flipped}>
                  <span className="back-label">{locale === 'es' ? 'EN BREVE' : 'IN A NUTSHELL'}</span>
                  <h3>{project.shortName}</h3>
                  <p>{project.summary}</p>
                  <div className="orbit-actions back-actions">
                    <Link className="orbit-open" to={`/proyectos/${project.slug}`}>{t.openProject}<ArrowIcon diagonal /></Link>
                    <button className="orbit-flip" type="button" onClick={() => setFlipped(false)}>{t.flipBack}</button>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
      <div className="orbit-controls">
        <button type="button" className="orbit-arrow" onClick={() => change(active - 1)} aria-label={locale === 'es' ? 'Proyecto anterior' : 'Previous project'}><span>←</span></button>
        <div className="orbit-dots" aria-label={`${active + 1} / ${list.length}`}>
          {list.map((project, index) => <button key={project.slug} type="button" className={active === index ? 'is-active' : ''} onClick={() => change(index)} aria-label={`${locale === 'es' ? 'Ver' : 'View'} ${project.shortName}`} aria-current={active === index ? 'true' : undefined} />)}
        </div>
        <button type="button" className="orbit-arrow" onClick={() => change(active + 1)} aria-label={locale === 'es' ? 'Siguiente proyecto' : 'Next project'}><span>→</span></button>
      </div>
      <p className="carousel-hint">{t.carouselHint}</p>
    </div>
  )
}

function HomePage({ locale }: { locale: Locale }) {
  const t = ui[locale]
  usePageMetadata(locale)
  const [activeWork, setActiveWork] = useState(0)
  const localProjects = projects[locale]
  return (
    <main>
      <section className="hero section-wrap" id="inicio">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-mark" />{locale === 'es' ? 'ESTUDIANTE · DESARROLLADOR · CREADOR' : 'STUDENT · DEVELOPER · BUILDER'}</div>
          <h1>José Ricardo<br /><span>Aguilar <span className="hero-last-name">Valdez</span></span><i>.</i></h1>
          <p className="hero-role">{t.role}</p>
          <p className="hero-thesis">{t.intro}</p>
          <p className="hero-support">{t.heroSupport}</p>
          <div className="hero-availability"><span className="availability-dot" />{t.availability}</div>
          <div className="hero-actions">
            <a className="button button-primary" href="#proyectos">{t.viewProjects}<ArrowIcon /></a>
            <a className="button button-quiet" href={locale === 'es' ? profile.cvSpanish : profile.cvEnglish} download>{t.downloadCv}<ArrowIcon diagonal /></a>
          </div>
          <div className="hero-contact-line">
            <a href={`mailto:${profile.email}`}>{profile.email}</a><span>·</span><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </div>
        <div className="hero-portrait" aria-label={locale === 'es' ? 'Espacio reservado para una fotografía de José Ricardo' : 'Reserved space for a photo of José Ricardo'}>
          <div className="portrait-orbit portrait-orbit-a" />
          <div className="portrait-orbit portrait-orbit-b" />
          <div className="portrait-mark"><span>JR</span><small>JOSÉ RICARDO<br />AGUILAR VALDEZ</small></div>
          <span className="portrait-caption">{locale === 'es' ? 'SAN SALVADOR · EL SALVADOR' : 'SAN SALVADOR · EL SALVADOR'}</span>
          <span className="portrait-coordinate">13°41′N<br />89°11′W</span>
        </div>
        <a className="hero-scroll" href="#proyectos"><span />{locale === 'es' ? 'DESPLAZA PARA EXPLORAR' : 'SCROLL TO EXPLORE'}</a>
      </section>

      <section className="projects-section section-wrap" id="proyectos">
        <div className="section-heading projects-heading">
          <div><p className="eyebrow"><span className="eyebrow-mark" />{t.selectedWork}</p><h2>{t.carouselTitle}</h2></div>
          <span className="project-count">05 <span>/ 05</span></span>
        </div>
        <ArcCarousel locale={locale} />
        <div className="project-index" aria-label={t.projectIndex}>
          <span className="index-label">{locale === 'es' ? 'IR A' : 'JUMP TO'}</span>
          {localProjects.map((project, index) => <Link key={project.slug} to={`/proyectos/${project.slug}`} onMouseEnter={() => setActiveWork(index)} className={activeWork === index ? 'index-active' : ''}><span>0{index + 1}</span>{project.shortName}<ArrowIcon diagonal /></Link>)}
        </div>
      </section>

      <section className="about-section section-wrap" id="sobre-mi">
        <div className="about-topline"><p className="eyebrow"><span className="eyebrow-mark" />{t.aboutEyebrow}</p><span className="about-index">JRA / 2026</span></div>
        <div className="about-layout">
          <h2>{t.aboutTitle}</h2>
          <div className="about-copy"><p>{t.aboutBody}</p><a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn<ArrowIcon diagonal /></a></div>
        </div>
        <div className="process-grid">
          {t.process.map((item) => <article className="process-step" key={item.n}><span>{item.n}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}
        </div>
      </section>

      <section className="skills-section section-wrap">
        <div className="section-heading skills-heading"><div><p className="eyebrow"><span className="eyebrow-mark" />{t.skillsEyebrow}</p><h2>{t.skillsTitle}</h2></div><span className="skills-symbol" aria-hidden="true">&lt;/&gt;</span></div>
        <div className="skill-groups">
          {t.skillGroups.map((group, index) => <article className="skill-group" key={group.name}><span className="skill-group-index">0{index + 1}</span><h3>{group.name}</h3><div className="skill-list">{group.items.map((item) => <span key={item}>{item}</span>)}</div></article>)}
        </div>
      </section>

      <section className="experience-section section-wrap">
        <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-mark" />{t.backgroundEyebrow}</p><h2>{locale === 'es' ? 'Aprender, enseñar y construir.' : 'Learning, teaching, and building.'}</h2></div></div>
        <div className="background-grid">
          <article className="education-card"><span className="background-label">{locale === 'es' ? 'FORMACIÓN' : 'EDUCATION'}</span><div className="education-symbol" aria-hidden="true">U<span>D</span>B</div><h3>{t.education}</h3><p>{t.university}</p></article>
          <div className="experience-list">{t.experience.map((item) => <article className="experience-item" key={item.title}><span className="experience-date">{item.dates}</span><div><h3>{item.title}</h3><p className="experience-place">{item.place}</p><p>{item.text}</p></div><ArrowIcon diagonal /></article>)}</div>
        </div>
      </section>

      <section className="contact-section section-wrap" id="contacto">
        <div className="contact-top"><p className="eyebrow"><span className="eyebrow-mark" />{locale === 'es' ? 'DISPONIBILIDAD' : 'AVAILABILITY'}</p><span className="contact-signal"><i />{locale === 'es' ? 'ABIERTO A CONVERSACIONES' : 'OPEN TO CONVERSATIONS'}</span></div>
        <h2>{t.availabilityTitle}</h2>
        <p className="contact-subtitle">{t.availabilityBody}</p>
        <a className="contact-mail" href={`mailto:${profile.email}`}>{profile.email}<ArrowIcon diagonal /></a>
        <div className="contact-links"><a href={profile.phoneHref}>{profile.phone}</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn<ArrowIcon diagonal /></a><a href={profile.github} target="_blank" rel="noreferrer">GitHub<ArrowIcon diagonal /></a></div>
      </section>
    </main>
  )
}

function FlowIllustration({ locale, project }: { locale: Locale; project: Project }) {
  const t = ui[locale]
  if (project.slug === 'margaritas-cafe') {
    const labels = locale === 'es' ? ['Buscar platillo', 'Armar ticket', 'Confirmar venta', 'Consultar reportes'] : ['Find a menu item', 'Build a ticket', 'Confirm sale', 'Review reports']
    return <div className="flow-art" aria-label={locale === 'es' ? 'Flujo documentado del punto de venta' : 'Documented point-of-sale flow'}><span className="flow-art-label">{t.imagePlaceholder}</span>{labels.map((label, i) => <div className="flow-node" key={label}><span>0{i + 1}</span><strong>{label}</strong>{i < labels.length - 1 && <i aria-hidden="true">→</i>}</div>)}</div>
  }
  if (project.slug === 'psi-nergy') {
    return <div className="book-illustration"><div className="book-leaf book-left"><span>26</span><small>{locale === 'es' ? 'PÁGINAS WEBP' : 'WEBP PAGES'}</small></div><div className="book-leaf book-right"><span>↗</span><small>{locale === 'es' ? 'PLIEGOS · ZOOM · TECLADO' : 'SPREADS · ZOOM · KEYBOARD'}</small></div><div className="book-spine" /></div>
  }
  return <div className="system-illustration"><span className="system-label">{locale === 'es' ? 'FLUJO DE DATOS' : 'DATA FLOW'}</span><div className="system-track"><span>UI</span><i /><span>{project.slug === 'setlist-tempo' ? 'BPM' : 'API'}</span><i /><span>{project.slug === 'setlist-tempo' ? 'MP3' : 'DATA'}</span></div><p>{project.slug === 'setlist-tempo' ? (locale === 'es' ? 'Procesamiento local · Consulta externa opcional' : 'Local processing · Optional external lookup') : (locale === 'es' ? 'Interfaz · lógica de dominio · almacenamiento' : 'Interface · domain logic · storage')}</p></div>
}

function SceneVisual({ locale, project, scene, index }: { locale: Locale; project: Project; scene: Project['scenes'][number]; index: number }) {
  return (
    <div className={`scene-visual scene-visual-${project.slug}`} style={{ '--project-accent': project.accent } as React.CSSProperties}>
      {scene.image ? <img src={scene.image} alt={scene.imageAlt ?? ''} loading="lazy" decoding="async" /> : <FlowIllustration locale={locale} project={project} />}
      <span className="scene-visual-index">{String(index + 1).padStart(2, '0')} / {String(project.scenes.length).padStart(2, '0')}</span>
      <span className="scene-visual-caption">{scene.eyebrow}</span>
    </div>
  )
}

function ProjectPage({ locale }: { locale: Locale }) {
  const { slug } = useParams()
  const navigate = useNavigate()
  const t = ui[locale]
  const currentList = projects[locale]
  const project = currentList.find((item) => item.slug === slug)
  const currentIndex = currentList.findIndex((item) => item.slug === slug)
  usePageMetadata(locale, project?.shortName ?? t.notFound)

  if (!project) return <main className="not-found section-wrap"><p className="eyebrow">404 / {locale === 'es' ? 'NO ENCONTRADO' : 'NOT FOUND'}</p><h1>{t.notFound}</h1><Link className="button button-primary" to="/">{t.backHome}<ArrowIcon /></Link></main>

  const previous = currentList[(currentIndex - 1 + currentList.length) % currentList.length]
  const next = currentList[(currentIndex + 1) % currentList.length]
  return (
    <main className="case-page" style={{ '--project-accent': project.accent } as React.CSSProperties}>
      <section className="case-hero section-wrap">
        <Link to="/#proyectos" className="back-link"><span>←</span>{t.backHome}</Link>
        <div className="case-hero-grid">
          <div className="case-intro">
            <div className="eyebrow"><span className="eyebrow-mark" />{project.category}</div>
            <h1>{project.shortName}<span className="case-period">{project.period}</span></h1>
            <p className="case-intro-copy">{project.intro}</p>
            <div className="case-status"><i />{project.status}</div>
            <div className="case-hero-links">
              {project.links.map((link) => <a className={link.kind === 'demo' ? 'button button-primary' : 'button button-quiet'} key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label}<ArrowIcon diagonal /></a>)}
              {project.slug === 'setlist-tempo' && <a className="button button-quiet" href={`mailto:${profile.email}?subject=${encodeURIComponent(locale === 'es' ? 'Consulta sobre Setlist-Tempo' : 'Setlist-Tempo inquiry')}`}>{t.requestApk}<ArrowIcon diagonal /></a>}
            </div>
          </div>
          <div className="case-hero-art">
            {project.image ? <img src={project.image} alt={project.imageAlt} fetchPriority="high" /> : <FlowIllustration locale={locale} project={project} />}
            <span className="case-hero-art-label">{project.status}</span>
          </div>
        </div>
        <div className="case-stack"><span>{t.caseStack}</span><div>{project.stack.map((item) => <span key={item}>{item}</span>)}</div></div>
      </section>

      <section className="case-walkthrough section-wrap">
        <div className="case-walkthrough-heading"><p className="eyebrow"><span className="eyebrow-mark" />{t.caseExplore}</p><h2>{project.summary}</h2><p>{t.caseNote}</p></div>
        <div className="scene-list">
          {project.scenes.map((scene, index) => <article className={`story-scene${index % 2 ? ' scene-reverse' : ''}`} id={`scene-${index + 1}`} key={scene.title}>
            <div className="scene-copy"><span className="scene-eyebrow">{scene.eyebrow}</span><h3>{scene.title}</h3><p>{scene.body}</p>{scene.note && <p className="scene-note"><i />{scene.note}</p>}</div>
            <SceneVisual locale={locale} project={project} scene={scene} index={index} />
          </article>)}
        </div>
      </section>

      <section className="case-close section-wrap">
        <p className="eyebrow"><span className="eyebrow-mark" />{t.caseClose}</p>
        <p className="case-close-line">{project.closing}</p>
        <div className="case-nav"><Link to={`/proyectos/${previous.slug}`}><span>← {t.casePrevious}</span><strong>{previous.shortName}</strong></Link><Link to={`/proyectos/${next.slug}`}><span>{t.caseNext} →</span><strong>{next.shortName}</strong></Link></div>
        <button type="button" className="case-return" onClick={() => navigate('/#proyectos')}>{t.allProjects}<ArrowIcon /></button>
      </section>
    </main>
  )
}

function Footer({ locale, onCookieSettings }: { locale: Locale; onCookieSettings: () => void }) {
  const t = ui[locale]
  const repoUrl = import.meta.env.VITE_PORTFOLIO_REPO_URL || profile.portfolioRepository
  return (
    <footer className="site-footer section-wrap">
      <div className="footer-main"><Brand /><p>{t.footerTag}</p>{repoUrl ? <a className="footer-repo" href={repoUrl} target="_blank" rel="noreferrer"><span>{t.footerJoke}</span><ArrowIcon diagonal /></a> : <div className="footer-repo footer-repo-pending"><span>{t.footerJoke}</span><small>{t.footerRepositoryPending}</small></div>}</div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} {profile.name}</span><div><button type="button" onClick={onCookieSettings}>{t.cookies.settings}</button><a href={`mailto:${profile.email}`}>{profile.email}</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></div></div>
    </footer>
  )
}

function CookieNotice({ locale, consent, show, onChoice, onDismiss }: { locale: Locale; consent: 'accepted' | 'rejected' | null; show: boolean; onChoice: (choice: 'accepted' | 'rejected') => void; onDismiss: () => void }) {
  const t = ui[locale].cookies
  if (!show) return null
  return (
    <aside className="cookie-notice" aria-label={locale === 'es' ? 'Preferencias de privacidad' : 'Privacy preferences'}>
      <div className="cookie-copy"><span className="cookie-eyebrow">{locale === 'es' ? 'PRIVACIDAD · TU DECISIÓN' : 'PRIVACY · YOUR CHOICE'}</span><h2>{t.title}</h2><p>{t.body}</p>{consent && <span className="cookie-saved">{t.saved}</span>}</div>
      <div className="cookie-actions"><button className="cookie-primary" type="button" onClick={() => onChoice('accepted')}>{t.accept}</button><button className="cookie-secondary" type="button" onClick={() => onChoice('rejected')}>{t.reject}</button><button className="cookie-later" type="button" onClick={onDismiss}>{t.continue}</button></div>
    </aside>
  )
}

function PointerDetail() {
  const dotRef = useRef<HTMLSpanElement>(null)
  const ringRef = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!finePointer.matches || reduced.matches) return
    let frame = 0
    let x = -100
    let y = -100
    const move = (event: PointerEvent) => {
      x = event.clientX
      y = event.clientY
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (dotRef.current) dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
        if (ringRef.current) ringRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
      })
    }
    const click = (event: PointerEvent) => {
      const target = event.target
      if (!(target instanceof Element) || !target.closest('a, button')) return
      if (!ringRef.current) return
      ringRef.current.style.setProperty('--click-x', `${event.clientX}px`)
      ringRef.current.style.setProperty('--click-y', `${event.clientY}px`)
      ringRef.current.classList.remove('clicking')
      void ringRef.current.offsetWidth
      ringRef.current.classList.add('clicking')
    }
    document.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerdown', click, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('pointermove', move)
      document.removeEventListener('pointerdown', click)
    }
  }, [])
  return <><span className="pointer-dot" ref={dotRef} aria-hidden="true" /><span className="pointer-ripple" ref={ringRef} aria-hidden="true" /></>
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale)
  const [consent, setConsent] = useState<'accepted' | 'rejected' | null>(getInitialConsent)
  const [showCookieNotice, setShowCookieNotice] = useState(() => getInitialConsent() === null)
  const [dismissedForVisit, setDismissedForVisit] = useState(false)

  function changeLocale(next: Locale) {
    setLocale(next)
    try { localStorage.setItem(STORAGE.locale, next) } catch { /* Preference stays in memory if storage is unavailable. */ }
  }

  function recordChoice(choice: 'accepted' | 'rejected') {
    setConsent(choice)
    try { localStorage.setItem(STORAGE.consent, choice) } catch { /* Consent remains active for this visit. */ }
    setShowCookieNotice(false)
  }

  function dismissNotice() {
    setDismissedForVisit(true)
    setShowCookieNotice(false)
  }

  function openCookieSettings() {
    setDismissedForVisit(false)
    setShowCookieNotice(true)
  }

  return (
    <>
      <ScrollReset />
      <PointerDetail />
      <Header locale={locale} onLocaleChange={changeLocale} />
      <Routes>
        <Route path="/" element={<HomePage locale={locale} />} />
        <Route path="/proyectos/:slug" element={<ProjectPage locale={locale} />} />
        <Route path="*" element={<ProjectPage locale={locale} />} />
      </Routes>
      <Footer locale={locale} onCookieSettings={openCookieSettings} />
      <CookieNotice locale={locale} consent={consent} show={showCookieNotice && !dismissedForVisit} onChoice={recordChoice} onDismiss={dismissNotice} />
    </>
  )
}
