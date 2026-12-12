import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile'
import { Profile, sections, StaticProfile, type Section } from './PortfolioContent'
import Icon from './Icon'

type Light = 'day' | 'night'

function useDaylight() {
  const [light, setLight] = useState<Light>('night')

  useEffect(() => {
    let timer: number
    function sync() {
      const now = new Date()
      const hour = now.getHours()
      const boundary = new Date(now)
      // Local calendar hours keep 6 am and 6 pm correct through daylight saving changes.
      if (hour >= 18) boundary.setDate(boundary.getDate() + 1)
      const daytime = hour >= 6 && hour < 18
      boundary.setHours(daytime ? 18 : 6, 0, 0, 0)
      setLight(daytime ? 'day' : 'night')
      window.clearTimeout(timer)
      timer = window.setTimeout(sync, boundary.getTime() - now.getTime())
    }
    sync()
    document.addEventListener('visibilitychange', sync)
    window.addEventListener('pageshow', sync)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', sync)
      window.removeEventListener('pageshow', sync)
    }
  }, [])

  return light
}

function visibleSection() {
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
    // Several links may land at the same scroll offset on tall screens.
    const target = sections.find(section => '#' + section.id === location.hash)
    if (target && (document.getElementById(target.id)?.getBoundingClientRect().top ?? -1) >= 0) return target
    return sections.at(-1)
  }
  return sections.findLast(section =>
    (document.getElementById(section.id)?.getBoundingClientRect().top ?? Infinity) <= window.innerHeight * .35
  )
}

function ReadingView({ light, onSwitch }: { light: Light; onSwitch: () => void }) {
  const [current, setCurrent] = useState<Section>()
  useEffect(() => {
    const update = () => setCurrent(visibleSection())
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    window.addEventListener('hashchange', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('hashchange', update)
    }
  }, [])

  return (
    <main className="document academic">
      <nav className="contents" aria-label="Reading view sections">
        {sections.map(section => (
          <a href={'#' + section.id} key={section.id} aria-current={current === section ? 'location' : undefined}>
            {section.title}
          </a>
        ))}
        <button className="control return" onClick={onSwitch} aria-label="Switch to lab view">
          <Icon name="panel" />Lab view
        </button>
      </nav>
      <img className="banner" src={`/images/lab/lab-${light}.webp`} alt="Pixel art of Junseong’s lab" />
      <Profile academic />
      {sections.map(({ id, title, Content }) => (
        <section key={id} id={id}>
          <h2>{title}</h2>
          <Content />
        </section>
      ))}
    </main>
  )
}

function readSection() {
  return sections.find(section => '#' + section.id === location.hash) ?? sections[0]
}

export default function Lab() {
  const [view, setView] = useState<'academic' | 'lab'>()
  const [active, setActive] = useState<Section>(sections[0])
  const [collapsed, setCollapsed] = useState(true)
  const light = useDaylight()
  const closeButton = useRef<HTMLButtonElement>(null)
  const reopen = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const entryIndex = useRef(0)
  const finishTransition = useRef<(() => void) | null>(null)

  useEffect(() => {
    function sync() {
      const mode = new URLSearchParams(location.search).get('view')
      const academic = mode === 'profile' || mode === 'academic'
      setView(academic ? 'academic' : 'lab')
      setActive(readSection())
      if (!academic) setCollapsed(!location.hash)
    }
    sync()
    window.addEventListener('hashchange', sync)
    window.addEventListener('popstate', sync)
    return () => {
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('popstate', sync)
    }
  }, [])

  useEffect(() => {
    const target = view === 'academic' ? document.getElementById(active.id) : list.current
    const entry = entryIndex.current ? target?.querySelectorAll('article')[entryIndex.current] : null
    entryIndex.current = 0
    if (view === 'academic' && location.hash) {
      (entry ?? target)?.scrollIntoView({ behavior: 'instant' })
    } else if (list.current) {
      const cards = list.current
      cards.scrollTop = 0
      if (entry) {
        // On phones the page scrolls. On desktop only the drawer list scrolls.
        if (getComputedStyle(cards).overflowY === 'visible') entry.scrollIntoView({ behavior: 'instant' })
        else cards.scrollTop = entry.getBoundingClientRect().top - cards.getBoundingClientRect().top
      }
    }
    // Let the browser capture the new view only after React has placed the target section.
    finishTransition.current?.()
    finishTransition.current = null
  }, [active, view])

  function switchView() {
    const reading = view === 'lab'
    const url = new URL(location.href)
    const section = reading ? (collapsed ? undefined : active) : visibleSection()
    if (reading) url.searchParams.set('view', 'profile')
    else url.searchParams.delete('view')
    url.hash = section?.id ?? ''

    // Both layouts render the same ordered articles. Keep the one being read in sight.
    const source = reading ? list.current : section && document.getElementById(section.id)
    const edge = reading ? source?.getBoundingClientRect().top : document.querySelector('.contents')?.getBoundingClientRect().bottom
    const entries = Array.from(source?.querySelectorAll('article') ?? [])
    const index = entries.findIndex(entry => entry.getBoundingClientRect().bottom > (edge ?? 0) + 32)

    function change() {
      entryIndex.current = Math.max(0, index)
      history.pushState(null, '', url)
      setActive(section ?? sections[0])
      setCollapsed(!section)
      setView(reading ? 'academic' : 'lab')
      window.scrollTo({ top: 0, behavior: 'instant' })
      if (!reading && section) focusTab(section, false)
    }

    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      change()
      return
    }
    document.startViewTransition(() => new Promise<void>(resolve => {
      finishTransition.current = resolve
      change()
    }))
  }

  function inspect(section: Section) {
    if (location.hash !== '#' + section.id) history.pushState(null, '', '#' + section.id)
    setActive(section)
    setCollapsed(false)
    focusTab(section)
  }

  function focusTab(section: Section, reset = true) {
    requestAnimationFrame(() => {
      const tab = document.getElementById('tab-' + section.id)
      tab?.focus({ preventScroll: true })
      if (tab && tab.getBoundingClientRect().bottom > window.innerHeight - 130) {
        tab.parentElement?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
      }
      if (reset && list.current) list.current.scrollTop = 0
    })
  }

  function collapse() {
    setCollapsed(true)
    requestAnimationFrame(() => reopen.current?.focus({ preventScroll: true }))
  }

  if (!view) return <StaticProfile />
  if (view === 'academic') return <ReadingView light={light} onSwitch={switchView} />

  return (
    <main className={collapsed ? 'lab collapsed' : 'lab'} onKeyDown={event => {
      if (event.key === 'Escape' && !collapsed && closeButton.current?.offsetWidth) collapse()
    }}>
      <div className="scene" aria-label="Junseong Lee’s interactive lab" role="region">
        <div className="stage">
          <picture>
            <source media="(prefers-reduced-motion: reduce)" srcSet={`/images/lab/lab-${light}.webp`} />
            <source media="(max-width: 1024px)" srcSet={`/images/wallpaper/${light}-mobile.gif`} />
            <img className="wallpaper" src={`/images/wallpaper/${light}.gif`} alt="" fetchPriority="high" />
          </picture>
          <span className="avatar-name">Jun</span>
          {sections.map(section => section.hotspot && (
            <button key={section.id} className={'spot ' + section.id} aria-label={section.title}
              onClick={() => inspect(section)}>
              <svg className="marker" viewBox="0 0 13 10" aria-hidden="true" shapeRendering="crispEdges">
                <path fill="#381f17" d="M0 0h13v4h-2v2H9v2H8v2H5V8H4V6H2V4H0z" />
                <path fill="currentColor" d="M1 1h11v2h-2v2H8v2H7v1H6V7H5V5H3V3H1z" />
                <path fill="#fff4ca" d="M1 1h11v1H1z" />
              </svg>
              <span className="label">{section.title}</span>
            </button>
          ))}
        </div>
        <div className="hud glass"><Icon name="pointer" />Click objects to explore</div>
      </div>
      <div className="launcher glass">
        <button className="control" ref={reopen} onClick={() => inspect(active)}><Icon name="panel" />Open Portfolio</button>
        <button className="control" onClick={switchView}><Icon name="book" />Reading view</button>
      </div>
      <aside className="drawer glass" aria-label="Portfolio">
        <div className="utilities">
          <button className="control" onClick={switchView}><Icon name="book" />Reading view</button>
          <button ref={closeButton} className="collapse" onClick={collapse} aria-label="Collapse portfolio" title="Collapse portfolio (Esc)"><Icon name="close" /></button>
        </div>
        <Profile />
        <div className="tabs" role="tablist" aria-label="Portfolio sections">
          {sections.map((section, i) => (
            <button key={section.id} role="tab" id={'tab-' + section.id} aria-controls="cards"
              aria-selected={active === section} tabIndex={active === section ? 0 : -1}
              onClick={() => inspect(section)}
              onKeyDown={event => {
                const last = sections.length - 1
                const otherRow = (i + 3) % sections.length
                const index = {
                  ArrowDown: otherRow, ArrowUp: otherRow,
                  ArrowRight: i === last ? 0 : i + 1,
                  ArrowLeft: i ? i - 1 : last,
                  Home: 0, End: last,
                }
                if (Object.hasOwn(index, event.key)) {
                  event.preventDefault()
                  inspect(sections[index[event.key as keyof typeof index]])
                }
              }}>
              {section.title}
            </button>
          ))}
        </div>
        <div id="cards" className="cards" ref={list} role="tabpanel" aria-labelledby={'tab-' + active.id} tabIndex={0}>
          <active.Content compact />
          <footer className="links">
            <Link href="/research/">Research index</Link>
            <Link href="/projects/">Project index</Link>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn <Icon name="open" /></a>
          </footer>
        </div>
      </aside>
    </main>
  )
}
