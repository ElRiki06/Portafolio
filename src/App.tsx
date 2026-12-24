import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { MouseEvent, ReactNode, RefObject } from 'react'
import { ArcCarousel, carouselLinkId } from './ArcCarousel'
import { Link, Route, Routes, useLocation, useNavigationType, useParams } from 'react-router-dom'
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

function RouteFocus({ openedCarousel }: { openedCarousel: RefObject<boolean> }) {
  const location = useLocation()
  const navigationType = useNavigationType()
  const previousPath = useRef(location.pathname)

  useLayoutEffect(() => {
    const pathChanged = previousPath.current !== location.pathname
    previousPath.current = location.pathname
    const restored = location.pathname === '/' && pathChanged &&
      (location.state?.restoreCarousel || (navigationType === 'POP' && openedCarousel.current))

    if (location.pathname === '/') openedCarousel.current = false

    const id = location.hash.slice(1)
    const target = restored
      ? document.getElementById(carouselLinkId)
      : id === 'proyectos'
        ? document.getElementById('projects-title')
        : document.getElementById(id)
    if (target) {
      target.focus({ preventScroll: true })
      target.scrollIntoView({ block: restored ? 'center' : 'start' })
    } else if (pathChanged) {
      document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
    }
  }, [location, navigationType, openedCarousel])

  return null
}

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="icon-arrow">
      {diagonal ? <path d="M5 15 15 5M6 5h9v9" /> : <path d="M3 10h13M11 5l5 5-5 5" />}
    </svg>
  )
}

function Brand({ locale }: { locale: Locale }) {
  return (
    <Link className="brand" to="/" aria-label={`JR/A · ${profile.name} · ${ui[locale].nav.home}`}>
      <span className="brand-mark" aria-hidden="true">JR<span>/</span>A</span>
    </Link>
  )
}

function Header({ locale, onLocaleChange }: { locale: Locale; onLocaleChange: (next: Locale) => void }) {
  const t = ui[locale]
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const menuButton = useRef<HTMLButtonElement>(null)
  useEffect(() => setMenuOpen(false), [location.key])

  const navItems = [
    { label: t.nav.home, href: '/' },
    { label: t.nav.work, href: '/#proyectos' },
    { label: t.nav.about, href: '/#sobre-mi' },
    { label: t.nav.contact, href: '/#contacto' },
  ]

  function closeMenuOnEscape(event: React.KeyboardEvent<HTMLElement>) {
    if (!menuOpen || event.key !== 'Escape') return
    setMenuOpen(false)
    menuButton.current?.focus()
  }

  return (
    <header className="site-header" onKeyDown={closeMenuOnEscape}>
      <div className="header-inner">
        <Brand locale={locale} />
        <div className="header-actions">
          <button className="language-switch" type="button" aria-label={`ES / EN · ${t.language}`} onClick={() => onLocaleChange(locale === 'es' ? 'en' : 'es')}>
            <span className={locale === 'es' ? 'selected' : ''}>ES</span><span className="language-sep">/</span><span className={locale === 'en' ? 'selected' : ''}>EN</span>
          </button>
          <a className="header-cv" href={profile.cv} download aria-label={t.downloadCv}>
            <span>{t.downloadCv}</span><svg className="icon-arrow" aria-hidden="true" viewBox="0 0 20 20"><path d="M10 2v10m-4-4 4 4 4-4M4 14v3h12v-3" /></svg>
          </a>
          <button className="menu-toggle" type="button" ref={menuButton} aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen((open) => !open)}>
            {locale === 'es' ? 'Menú' : 'Menu'}
          </button>
        </div>
        <nav id="main-nav" className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label={locale === 'es' ? 'Navegación principal' : 'Main navigation'}>
          {navItems.map((item) => <Link key={item.href} to={item.href} onClick={() => setMenuOpen(false)}>{item.label}</Link>)}
        </nav>
      </div>
    </header>
  )
}



function HomePage({ locale, active, onSelect, onOpen, notice }: {
  locale: Locale
  active: number
  onSelect: (index: number) => void
  onOpen: () => void
  notice: ReactNode
}) {
  const t = ui[locale]
  usePageMetadata(locale)
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="hero section-wrap" id="inicio">
        <h1 tabIndex={-1}>José Ricardo<br />Aguilar Valdez</h1>
        <div className="hero-copy">
          <p className="hero-role">{t.role}</p>
          <p className="hero-education">{t.heroEducation}</p>
          <p className="hero-availability">{t.availability}</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/#proyectos">{t.nav.work}</Link>
            <Link className="button button-quiet" to="/#contacto">{t.nav.contact}</Link>
            <a className="button hero-cv" href={profile.cv} download>{t.downloadCv}</a>
          </div>
        </div>
      </section>

      <ArcCarousel locale={locale} active={active} onSelect={onSelect} onOpen={onOpen} />
      {notice}

      <section className="about-section section-wrap" id="sobre-mi" tabIndex={-1}>
        <div className="about-topline"><p className="eyebrow">{t.aboutEyebrow}</p></div>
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

      <section className="contact-section section-wrap" id="contacto" tabIndex={-1}>
        <div className="contact-top"><p className="eyebrow"><span className="eyebrow-mark" />{locale === 'es' ? 'DISPONIBILIDAD' : 'AVAILABILITY'}</p><span className="contact-signal"><i />{locale === 'es' ? 'ABIERTO A CONVERSACIONES' : 'OPEN TO CONVERSATIONS'}</span></div>
        <h2>{t.availabilityTitle}</h2>
        <p className="contact-subtitle">{t.availabilityBody}</p>
        <a className="contact-mail" href={`mailto:${profile.email}`}>{profile.email}<ArrowIcon diagonal /></a>
        <div className="contact-links"><a href={profile.phoneHref}>{profile.phone}</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn<ArrowIcon diagonal /></a><a href={profile.github} target="_blank" rel="noreferrer">GitHub<ArrowIcon diagonal /></a></div>
      </section>
    </main>
  )
}

function FlowIllustration({ locale, visual }: { locale: Locale; visual: Project['evidence']['visual'] }) {
  const es = locale === 'es'
  if (visual === 'book') {
    return (
      <div className="reading-modes">
        <div><div className="page-diagram" aria-hidden="true"><span /></div><p>{es ? 'Una página en pantallas estrechas' : 'One page on narrow screens'}</p></div>
        <div><div className="page-diagram" aria-hidden="true"><span /><span /></div><p>{es ? 'Un pliego en pantallas anchas' : 'A spread on wide screens'}</p></div>
      </div>
    )
  }

  if (visual === 'system') {
    return (
      <dl className="tempo-sources">
        <div><dt>MP3</dt><dd>{es ? 'Análisis en el dispositivo' : 'On-device analysis'}</dd></div>
        <div><dt>{es ? 'Enlace de YouTube' : 'YouTube link'}</dt><dd>{es ? 'Consulta externa de BPM' : 'External BPM lookup'}</dd></div>
      </dl>
    )
  }

  const labels = visual === 'ticket'
    ? es ? ['Abrir un ticket', 'Editar los artículos', 'Validar el cambio', 'Conservar precios originales de artículos existentes']
      : ['Open a ticket', 'Edit its items', 'Validate the change', 'Keep original prices for existing items']
    : es ? ['Armar el ticket', 'Confirmar la venta', 'Registrar en una transacción']
      : ['Build the ticket', 'Confirm the sale', 'Record it in a transaction']
  return <ol className="flow-art">{labels.map((label) => <li key={label}>{label}</li>)}</ol>
}

function SceneVisual({ locale, project, scene, caption, primary = false }: {
  locale: Locale
  project: Project
  scene: Pick<Project['evidence'], 'image' | 'imageAlt' | 'visual'>
  caption?: string
  primary?: boolean
}) {
  return (
    <figure className={`scene-visual scene-visual-${project.slug}`}>
      {scene.image
        ? <img src={scene.image} alt={scene.imageAlt ?? ''} loading={primary ? 'eager' : 'lazy'} decoding="async" />
        : <FlowIllustration locale={locale} visual={scene.visual} />}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

function ProjectPage({ locale, notice }: { locale: Locale; notice: ReactNode }) {
  const { slug } = useParams()
  const { state } = useLocation()
  const restoreCarousel = state?.fromCarousel === true
  const t = ui[locale]
  const currentList = projects[locale]
  const project = currentList.find((item) => item.slug === slug)
  const currentIndex = currentList.findIndex((item) => item.slug === slug)
  usePageMetadata(locale, project?.shortName ?? t.notFound)

  if (!project) return <main className="not-found section-wrap" id="main-content" tabIndex={-1}><p className="eyebrow">404 / {locale === 'es' ? 'NO ENCONTRADO' : 'NOT FOUND'}</p><h1 tabIndex={-1}>{t.notFound}</h1><Link className="button button-primary" to="/">{t.backHome}<ArrowIcon /></Link>{notice}</main>

  const previous = currentList[(currentIndex - 1 + currentList.length) % currentList.length]
  const next = currentList[(currentIndex + 1) % currentList.length]
  return (
    <main id="main-content" tabIndex={-1} className="case-page" style={{ '--project-accent': project.accent } as React.CSSProperties}>
      <section className="case-hero section-wrap">
        <Link to="/#proyectos" state={{ restoreCarousel }} className="back-link"><span aria-hidden="true">←</span>{t.allProjects}</Link>
        <div className="case-hero-grid">
          <div className="case-intro">
            <p className="case-category">{project.category}</p>
            <h1 tabIndex={-1}>{project.shortName}<span className="case-period">{project.period}</span></h1>
            <p className="case-intro-copy">{project.intro}</p>
            <p className="case-status">{project.status}</p>
            {project.scope && <p className="case-scope">{project.scope}</p>}
            <div className="case-hero-links">
              {project.links.map((link) => <a className={link.kind === 'demo' ? 'button button-primary' : 'button button-quiet'} key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label}<ArrowIcon diagonal /></a>)}
              {project.slug === 'setlist-tempo' && <a className="button button-quiet" href={`mailto:${profile.email}?subject=${encodeURIComponent(locale === 'es' ? 'Consulta sobre Setlist-Tempo' : 'Setlist-Tempo inquiry')}`}>{t.requestApk}<ArrowIcon diagonal /></a>}
            </div>
          </div>
          <SceneVisual locale={locale} project={project} scene={project.evidence} caption={project.evidence.caption} primary />
        </div>
        <div className="case-stack"><span>{t.caseStack}</span><div>{project.stack.map((item) => <span key={item}>{item}</span>)}</div></div>
      </section>

      <section className="case-walkthrough section-wrap">
        <h2>{locale === 'es' ? 'Dentro del proyecto' : 'Inside the project'}</h2>
        <div className="scene-list">
          {project.scenes.map((scene, index) => <article className={`story-scene${index % 2 ? ' scene-reverse' : ''}`} id={`scene-${index + 1}`} key={scene.title}>
            <div className="scene-copy"><p className="scene-eyebrow">{scene.eyebrow}</p><h3>{scene.title}</h3><p>{scene.body}</p></div>
            <SceneVisual locale={locale} project={project} scene={scene} caption={scene.visual === 'ticket' ? (locale === 'es' ? 'Diagrama de edición de tickets según el flujo documentado.' : 'Ticket editing diagram based on the documented workflow.') : undefined} />
          </article>)}
        </div>
      </section>

      <nav className="case-close section-wrap" aria-label={locale === 'es' ? 'Más proyectos' : 'More projects'}>
        <div className="case-nav"><Link to={`/proyectos/${previous.slug}`} state={{ fromCarousel: restoreCarousel }}><span>← {t.casePrevious}</span><strong>{previous.shortName}</strong></Link><Link to={`/proyectos/${next.slug}`} state={{ fromCarousel: restoreCarousel }}><span>{t.caseNext} →</span><strong>{next.shortName}</strong></Link></div>
        <Link className="case-return" to="/#proyectos" state={{ restoreCarousel }}>{t.allProjects}<ArrowIcon /></Link>
      </nav>
      {notice}
    </main>
  )
}

function Footer({ locale, onCookieSettings }: { locale: Locale; onCookieSettings: (event: MouseEvent<HTMLButtonElement>) => void }) {
  const t = ui[locale]
  return (
    <footer className="site-footer section-wrap">
      <div className="footer-main"><Brand locale={locale} /><a className="footer-repo" href={profile.portfolioRepository} target="_blank" rel="noreferrer">{t.footerRepositoryPending}<ArrowIcon diagonal /></a></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} {profile.name}</span><div><button type="button" onClick={onCookieSettings}>{t.cookies.settings}</button><a href={`mailto:${profile.email}`}>{profile.email}</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></div></div>
    </footer>
  )
}

function CookieNotice({ locale, consent, show, onChoice, onDismiss }: { locale: Locale; consent: 'accepted' | 'rejected' | null; show: boolean; onChoice: (choice: 'accepted' | 'rejected') => void; onDismiss: () => void }) {
  const t = ui[locale].cookies
  if (!show) return null
  return (
    <aside className="cookie-notice section-wrap" id="privacy-notice" aria-labelledby="privacy-title">
      <div className="cookie-copy"><h2 id="privacy-title" tabIndex={-1}>{t.title}</h2><p>{t.body}</p>{consent && <span className="cookie-saved">{consent === 'accepted' ? t.accepted : t.rejected}</span>}</div>
      <div className="cookie-actions"><button className="cookie-primary" type="button" onClick={() => onChoice('accepted')}>{t.accept}</button><button className="cookie-secondary" type="button" onClick={() => onChoice('rejected')}>{t.reject}</button><button className="cookie-later" type="button" onClick={onDismiss}>{t.continue}</button></div>
    </aside>
  )
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale)
  const [consent, setConsent] = useState(getInitialConsent)
  const [noticeOpen, setNoticeOpen] = useState(() => getInitialConsent() === null)
  const [active, setActive] = useState(0)
  const privacyOpener = useRef<HTMLButtonElement>(null)
  const openedCarousel = useRef(false)

  useLayoutEffect(() => {
    if (noticeOpen && privacyOpener.current) document.getElementById('privacy-title')?.focus()
  }, [noticeOpen])

  function changeLocale(next: Locale) {
    setLocale(next)
    try { localStorage.setItem(STORAGE.locale, next) } catch { /* The choice still applies for this visit. */ }
  }

  function dismissNotice() {
    setNoticeOpen(false)
    const target = privacyOpener.current ?? document.getElementById('sobre-mi') ?? document.querySelector<HTMLElement>('.footer-bottom button')
    privacyOpener.current = null
    target?.focus()
  }

  function recordChoice(choice: 'accepted' | 'rejected') {
    setConsent(choice)
    try { localStorage.setItem(STORAGE.consent, choice) } catch { /* The choice still applies for this visit. */ }
    dismissNotice()
  }

  function openCookieSettings(event: MouseEvent<HTMLButtonElement>) {
    privacyOpener.current = event.currentTarget
    if (noticeOpen) document.getElementById('privacy-title')?.focus()
    else setNoticeOpen(true)
  }

  const notice = <CookieNotice locale={locale} consent={consent} show={noticeOpen} onChoice={recordChoice} onDismiss={dismissNotice} />
  return (
    <>
      <a className="skip-link" href="#main-content">{locale === 'es' ? 'Saltar al contenido' : 'Skip to content'}</a>
      <RouteFocus openedCarousel={openedCarousel} />
      <Header locale={locale} onLocaleChange={changeLocale} />
      <Routes>
        <Route path="/" element={<HomePage locale={locale} active={active} onSelect={setActive} onOpen={() => { openedCarousel.current = true }} notice={notice} />} />
        <Route path="/proyectos/:slug" element={<ProjectPage locale={locale} notice={notice} />} />
        <Route path="*" element={<ProjectPage locale={locale} notice={notice} />} />
      </Routes>
      <Footer locale={locale} onCookieSettings={openCookieSettings} />
    </>
  )
}
