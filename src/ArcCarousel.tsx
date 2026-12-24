import { useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, MouseEvent, PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { projects, ui } from './data'
import type { Locale } from './data'

type Props = {
  locale: Locale
  active: number
  onSelect: (index: number) => void
  onOpen: () => void
}

export const carouselLinkId = 'carousel-project-link'

export function ArcCarousel({ locale, active, onSelect, onOpen }: Props) {
  const list = projects[locale]
  const t = ui[locale]
  const es = locale === 'es'
  const [flipped, setFlipped] = useState(false)
  const [announcement, setAnnouncement] = useState<number | null>(null)
  const track = useRef<HTMLDivElement>(null)
  const activeLink = useRef<HTMLAnchorElement>(null)
  const summaryControl = useRef<HTMLButtonElement>(null)
  const nextFocus = useRef<'link' | 'summary' | null>(null)
  const gesture = useRef<{ id: number; x: number; y: number } | null>(null)
  const swipeHandled = useRef(false)

  useLayoutEffect(() => {
    if (!nextFocus.current) return
    const target = nextFocus.current === 'link' ? activeLink.current : summaryControl.current
    target?.focus({ preventScroll: true })
    nextFocus.current = null
  }, [active, flipped])

  function select(index: number) {
    const next = (index + list.length) % list.length
    if (next === active) return
    if (track.current?.contains(document.activeElement)) nextFocus.current = 'link'
    onSelect(next)
    setFlipped(false)
    setAnnouncement(next)
  }

  function toggleSummary() {
    nextFocus.current = flipped ? 'summary' : 'link'
    setFlipped(!flipped)
  }

  function startSwipe(event: PointerEvent<HTMLDivElement>) {
    swipeHandled.current = false
    if (!event.isPrimary || event.pointerType === 'mouse') return
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
  }

  function endSwipe(event: PointerEvent<HTMLDivElement>) {
    const start = gesture.current
    if (!start || start.id !== event.pointerId) return
    gesture.current = null
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      swipeHandled.current = true
      select(active + (dx < 0 ? 1 : -1))
    }
  }

  function preventSwipeClick(event: MouseEvent<HTMLDivElement>) {
    if (!swipeHandled.current || event.detail === 0) return
    event.preventDefault()
    event.stopPropagation()
  }

  function rememberOrigin(event: MouseEvent<HTMLAnchorElement>) {
    if (!(event.ctrlKey || event.metaKey || event.altKey || event.shiftKey)) onOpen()
  }

  const position = (index: number) => es ? `${index + 1} de ${list.length}` : `${index + 1} of ${list.length}`

  return (
    <section className="projects-section section-wrap" id="proyectos" aria-labelledby="projects-title" aria-roledescription={es ? 'carrusel' : 'carousel'}>
      <div className="projects-heading">
        <h2 id="projects-title" tabIndex={-1}>{t.nav.work}</h2>
        <span aria-hidden="true">{position(active)}</span>
      </div>
      <div className="project-orbit">
        <div className="orbit-track" ref={track} onPointerDown={startSwipe} onPointerUp={endSwipe} onPointerCancel={() => { gesture.current = null }} onClickCapture={preventSwipeClick}>
          <div className="orbit-arc" aria-hidden="true" />
          {list.map((project, index) => {
            const offset = (index - active + list.length + 2) % list.length - 2
            const selected = offset === 0
            return (
              <div className={`orbit-card orbit-card-${offset}${selected && flipped ? ' is-flipped' : ''}${selected && announcement !== null ? ' is-selected' : ''}`} key={project.slug} role="group" aria-roledescription={es ? 'tarjeta' : 'slide'} aria-label={`${project.shortName}, ${position(index)}`} aria-hidden={!selected || undefined} inert={!selected} style={{ '--project-accent': project.accent } as CSSProperties}>
                <div className="orbit-card-inner">
                  <div className="orbit-face orbit-front" aria-hidden={selected && flipped || undefined} inert={selected && flipped}>
                    <div className="orbit-art" aria-hidden="true">
                      {project.image ? <img src={project.image} alt="" width={480} height={240} loading={index === 0 ? 'eager' : 'lazy'} decoding="async" /> : <span className="margarita-mark">M<span>’</span>C</span>}
                    </div>
                    <h3>{project.shortName}</h3>
                    <p>{project.category}</p>
                    {selected && <div className="orbit-actions">
                      <Link className="button button-primary" id={!flipped ? carouselLinkId : undefined} ref={!flipped ? activeLink : undefined} to={`/proyectos/${project.slug}`} state={{ fromCarousel: true }} onClick={rememberOrigin}>{t.openProject}</Link>
                      <button className="button button-quiet" type="button" ref={summaryControl} onClick={toggleSummary}>{t.flipCard}</button>
                    </div>}
                  </div>
                  {selected && <div className="orbit-face orbit-back" aria-hidden={!flipped || undefined} inert={!flipped}>
                    <h3>{project.shortName}</h3>
                    <p className="orbit-summary">{project.summary}</p>
                    <p>{project.status}</p>
                    <div className="orbit-actions">
                      <Link className="button button-primary" id={flipped ? carouselLinkId : undefined} ref={flipped ? activeLink : undefined} to={`/proyectos/${project.slug}`} state={{ fromCarousel: true }} onClick={rememberOrigin}>{t.openProject}</Link>
                      <button className="button button-quiet" type="button" onClick={toggleSummary}>{t.flipBack}</button>
                    </div>
                  </div>}
                </div>
              </div>
            )
          })}
        </div>
        <div className="orbit-controls">
          <button type="button" className="orbit-arrow" onClick={() => select(active - 1)} aria-label={es ? 'Proyecto anterior' : 'Previous project'}><span aria-hidden="true">←</span></button>
          <div className="orbit-dots" role="group" aria-label={es ? 'Elegir proyecto' : 'Choose a project'}>
            {list.map((project, index) => <button key={project.slug} type="button" onClick={() => select(index)} aria-label={project.shortName} aria-current={active === index ? 'true' : undefined} />)}
          </div>
          <button type="button" className="orbit-arrow" onClick={() => select(active + 1)} aria-label={es ? 'Siguiente proyecto' : 'Next project'}><span aria-hidden="true">→</span></button>
        </div>
        <p className="visually-hidden" role="status">{announcement === null ? '' : `${list[announcement].shortName}, ${position(announcement)}`}</p>
      </div>
    </section>
  )
}
