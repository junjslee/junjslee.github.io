import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile'
import { Profile, sections, StaticProfile, type Section } from './PortfolioContent'
import Icon from './Icon'

type Light = 'day' | 'night'

function localLight(): Light {
  const hour = new Date().getHours()
  return hour >= 6 && hour < 18 ? 'day' : 'night'
}

function useDaylight() {
  const [automatic, setAutomatic] = useState<Light>('night')
  const [manual, setManual] = useState<Light>()
  useEffect(() => {
    const update = () => setAutomatic(localLight())
    update()
    const interval = window.setInterval(update, 30000)
    document.addEventListener('visibilitychange', update)
    return () => {
      window.clearInterval(interval)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])
  const light = manual ?? automatic
  function toggle() {
    const next = light === 'day' ? 'night' : 'day'
    setManual(next === automatic ? undefined : next)
  }
  return { light, toggle }
}

function Sound() {
  const audio = useRef<AudioContext | null>(null)
  const [enabled, setEnabled] = useState(false)
  useEffect(() => () => { void audio.current?.close() }, [])

  // A quiet filtered noise loop for the rain outside. Nothing starts before a gesture.
  function toggle() {
    if (audio.current) {
      void audio.current.close()
      audio.current = null
      setEnabled(false)
      return
    }
    const context = new AudioContext()
    const buffer = context.createBuffer(1, context.sampleRate * 4, context.sampleRate)
    const samples = buffer.getChannelData(0)
    for (let i = 0; i < samples.length; i++) samples[i] = (Math.random() - 0.5) * 0.12
    const source = context.createBufferSource()
    source.buffer = buffer
    source.loop = true
    const filter = context.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 1400
    source.connect(filter).connect(context.destination)
    source.start()
    audio.current = context
    setEnabled(true)
  }
  return (
    <button aria-pressed={enabled} title={enabled ? 'Mute rain' : 'Play rain'} aria-label="Rain sound" onClick={toggle}>
      <Icon name={enabled ? 'sound' : 'mute'} />
    </button>
  )
}

function FullProfile({ light, onSwitch }: { light: Light; onSwitch: () => void }) {
  return (
    <main className="document academic">
      <img className="banner" src={`/images/lab/lab-${light}.webp`} alt="Pixel art of Junseong’s lab" />
      <Profile academic />
      <nav className="contents" aria-label="Sections">
        {sections.map(section => <a href={'#' + section.id} key={section.id}>{section.title}</a>)}
        <button className="control return" onClick={onSwitch}><Icon name="panel" />Interactive Lab</button>
      </nav>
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
  const { light, toggle } = useDaylight()
  const closeButton = useRef<HTMLButtonElement>(null)
  const reopen = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLDivElement>(null)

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
    if (view === 'academic' && location.hash) document.getElementById(active.id)?.scrollIntoView()
    if (list.current) list.current.scrollTop = 0
  }, [active, view])

  function switchView() {
    const academic = view !== 'academic'
    const url = new URL(location.href)
    if (academic) url.searchParams.set('view', 'profile')
    else url.searchParams.delete('view')
    // Follow the selected tab into the full document and the visible section back to the lab.
    if (academic) {
      url.hash = collapsed ? '' : location.hash
    } else {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
      const current = atEnd ? sections.at(-1) : sections.filter(section =>
        (document.getElementById(section.id)?.getBoundingClientRect().top ?? Infinity) <= window.innerHeight * .35
      ).at(-1)
      setActive(current ?? sections[0])
      url.hash = current?.id ?? sections[0].id
    }
    history.pushState(null, '', url)
    setView(academic ? 'academic' : 'lab')
    setCollapsed(false)
    window.scrollTo(0, 0)
    if (!academic) focusTab(readSection())
  }

  function inspect(section: Section) {
    if (location.hash !== '#' + section.id) history.pushState(null, '', '#' + section.id)
    setActive(section)
    setCollapsed(false)
    focusTab(section)
  }

  function focusTab(section: Section) {
    requestAnimationFrame(() => {
      const tab = document.getElementById('tab-' + section.id)
      tab?.focus({ preventScroll: true })
      if (tab && tab.getBoundingClientRect().bottom > window.innerHeight - 130) {
        tab.parentElement?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
      }
      if (list.current) list.current.scrollTop = 0
    })
  }

  function collapse() {
    setCollapsed(true)
    requestAnimationFrame(() => reopen.current?.focus({ preventScroll: true }))
  }

  if (!view) return <StaticProfile />
  if (view === 'academic') return <FullProfile light={light} onSwitch={switchView} />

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
          {sections.map(section => section.hotspot && (
            <button key={section.id} className={'spot ' + section.id} aria-label={section.title}
              onClick={() => inspect(section)}>
              <span className="dot" />
              <span className="label">{section.title}</span>
            </button>
          ))}
        </div>
        <div className="hud glass">
          <span><Icon name="pointer" />Click objects to explore</span>
          <button onClick={toggle} title={light === 'day' ? 'Switch to night' : 'Switch to day'}>
            <Icon name={light === 'day' ? 'sun' : 'moon'} />{light === 'day' ? 'Day' : 'Night'}
          </button>
          <Sound />
        </div>
      </div>
      <div className="launcher glass">
        <button className="control" ref={reopen} onClick={() => inspect(active)}><Icon name="panel" />Open Portfolio</button>
        <button className="control" onClick={switchView}><Icon name="book" />Full Profile</button>
      </div>
      <aside className="drawer glass" aria-label="Portfolio">
        <div className="utilities">
          <button className="control" onClick={switchView}><Icon name="book" />Full Profile</button>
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
