import Link from 'next/link'
import { type ReactNode, useEffect, useRef, useState } from 'react'
import { channel, mixes } from '../data/mixes'
import { education, profile, recognitions, roles, skills } from '../data/profile'
import { funBuilds, projects } from '../data/projects'
import { presentations, researchEntries, type ResearchEntry } from '../data/research'
import Icon from './Icon'

function External({ href, children, title }: { href: string; children: ReactNode; title?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" title={title}>{children}<Icon name="open" /></a>
}

function ResumeChooser() {
  const menu = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    function dismiss(event: Event) {
      if (menu.current && !menu.current.contains(event.target as Node)) menu.current.open = false
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [])
  return (
    <details ref={menu} className="resumes" onKeyDown={event => {
      if (event.key === 'Escape' && event.currentTarget.open) {
        event.stopPropagation()
        event.currentTarget.open = false
        event.currentTarget.querySelector('summary')?.focus()
      }
    }}>
      <summary><Icon name="cv" />CV.pdf<Icon name="down" /></summary>
      <div onClick={() => { if (menu.current) menu.current.open = false }}>
        {profile.resumes.map(cv => <External key={cv.name} href={cv.href}>{cv.name} PDF</External>)}
      </div>
    </details>
  )
}

function CopyEmail() {
  const [status, setStatus] = useState<'Copy Email' | 'Copied!' | 'manual'>('Copy Email')
  useEffect(() => {
    if (status !== 'Copied!') return
    const timer = window.setTimeout(() => setStatus('Copy Email'), 2000)
    return () => clearTimeout(timer)
  }, [status])
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('Copied!')
    } catch {
      setStatus('manual')
    }
  }
  return (
    <>
      <button onClick={copy} title={profile.email} aria-live="polite">
        <Icon name={status === 'Copied!' ? 'check' : 'mail'} />{status === 'manual' ? 'Copy Email' : status}
      </button>
      {status === 'manual' && <input aria-label="Select email to copy" readOnly value={profile.email} autoFocus onFocus={e => e.target.select()} />}
    </>
  )
}

export function Profile({ academic = false }: { academic?: boolean }) {
  return (
    <header className="profile">
      <div className="identity">
        <div className="portrait">
          <img src={profile.portrait} alt="" width="200" height="200" />
        </div>
        <div className="intro">
          <h1>{profile.name}</h1>
          <p className="headline">{profile.headline}</p>
          <p className="studies">{profile.studies}</p>
        </div>
        {academic && <div className="bio">{profile.bio.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>}
      </div>
      {!academic && <p className="background">{profile.background}</p>}
      <div className="actions">
        {academic ? profile.resumes.map(cv => (
          <a className="resume-link" key={cv.name} href={cv.href} target="_blank" rel="noreferrer">
            <Icon name="cv" />{cv.name === 'Academic' ? 'Academic CV' : 'Industry résumé'}
          </a>
        )) : <ResumeChooser />}
        <a href={profile.links.scholar} title="Junseong Lee on Google Scholar" target="_blank" rel="noreferrer"><Icon name="scholar" />Scholar</a>
        <a href={profile.links.github} target="_blank" rel="noreferrer"><Icon name="github" />GitHub</a>
        <CopyEmail />
      </div>
      {academic && <div className="links"><a href={'mailto:' + profile.email}>{profile.email}</a><External href={profile.links.linkedin}>LinkedIn</External></div>}
    </header>
  )
}

export function StaticProfile() {
  return (
    <main className="document shim">
      <h1>{profile.name}</h1>
      <p>{profile.headline} · {profile.studies}</p>
      {profile.bio.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <p>My research includes two NeurIPS 2026 workshop posters and a study of automation bias in neonatal diagnosis published in npj Digital Medicine.</p>
      <nav className="links">
        <Link href="/research/">Research</Link><Link href="/projects/">Projects</Link>
        <ResumeChooser />
        <a href={profile.links.github}>GitHub</a><a href={profile.links.linkedin}>LinkedIn</a>
        <a href={profile.links.scholar}>Google Scholar</a><a href={profile.links.youtube}>SEØNG on YouTube</a>
        <a href={'mailto:' + profile.email}>{profile.email}</a>
      </nav>
    </main>
  )
}

export function Research({ compact = false }: { compact?: boolean }) {
  return <ResearchList entries={researchEntries} compact={compact} />
}

export function Presentations({ compact = false }: { compact?: boolean }) {
  return <ResearchList entries={presentations} compact={compact} />
}

function ResearchList({ entries, compact }: { entries: ResearchEntry[]; compact: boolean }) {
  return entries.map(entry => (
    <article key={entry.title} className="entry research-entry">
      {entry.image && <a className="figure" href={entry.image} target="_blank" rel="noreferrer">
        <img loading="lazy" src={entry.image} alt={entry.imageAlt} />
      </a>}
      <div className="meta">{entry.venue}{entry.year && !entry.venue.includes(entry.year) && ' · ' + entry.year}</div>
      <h3>{compact ? entry.shortTitle ?? entry.title : entry.title}</h3>
      <div className="kind">{entry.kind}</div>
      {entry.summary && <p>{entry.summary}</p>}
      {entry.authors && (!compact || !entry.outputs) && <p className="byline">{entry.authors}</p>}
      {(entry.doi || entry.links) && <div className="links">
        {entry.doi && <External href={'https://doi.org/' + entry.doi}>{compact ? 'Publication' : entry.doi}</External>}
        {entry.links?.map(link => <External key={link.href} href={link.href}>{link.label}</External>)}
        {entry.outputs?.map(paper => <External key={paper.href} href={paper.href}>{paper.label}</External>)}
      </div>}
    </article>
  ))
}

export function Projects() {
  return projects.map(item => (
    <article key={item.title} className="entry">
      <div className="meta">{item.category}</div>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <div className="stack">{item.techStack.join(' · ')}</div>
      {(item.liveLink || item.repoLink) && <div className="links">
        {item.liveLink && <External href={item.liveLink}>Website</External>}
        {item.repoLink && <External href={item.repoLink}>GitHub</External>}
      </div>}
    </article>
  ))
}

function Experience() {
  return (
    <>
      {roles.map(role => (
        <article key={role.org} className="entry">
          <div className="meta">{role.dates}</div>
          <h3>{role.title}</h3>
          {role.orgHref ? <External href={role.orgHref}>{role.org}</External> : role.org}
          <div className="kind">{[role.location, role.note].filter(Boolean).join(' · ')}</div>
          {role.bullets.map(bullet => <p key={bullet}>{bullet}</p>)}
        </article>
      ))}
      <article className="entry">
        <h3>Skills</h3>
        {skills.map(skill => <p key={skill.group}><strong>{skill.group}</strong><br />{skill.items}</p>)}
      </article>
    </>
  )
}

function Education() {
  return (
    <>
      <article className="entry">
        <div className="meta">{education.dates}</div>
        <h3>{education.school}</h3>
        <p>{education.degree}</p>
        <div className="kind">{education.detail}</div>
      </article>
      <article className="entry">
        <h3>Recognitions</h3>
        {recognitions.map(item => <p key={item.name}><strong>{item.name}</strong> · {item.year}<br />{item.detail}</p>)}
      </article>
    </>
  )
}

function OffTheClock() {
  return (
    <>
      <article className="entry">
        <h3><External href={channel.url}>{channel.name} · {channel.handle}</External></h3>
        <p>I DJ as {channel.name}. Here are two of my mixes.</p>
        {mixes.map(mix => (
          <a key={mix.url} className="mix" href={mix.url} target="_blank" rel="noreferrer">
            <img src={mix.thumbnail} loading="lazy" alt="" />{mix.title}<Icon name="open" />
          </a>
        ))}
      </article>
      <article className="entry">
        <h3>Beyond the Lab</h3>
        <dl>
          <dt>Grew up in</dt><dd>{profile.hometown}</dd>
          <dt>Hobbies</dt><dd>{profile.hobbies}</dd>
          <dt>Just for fun</dt><dd>{funBuilds.map(item => <External key={item.title} href={item.repoLink}>{item.title}</External>)}</dd>
        </dl>
        <div className="registration">{profile.registered}</div>
      </article>
    </>
  )
}

export const sections = [
  { id: 'research', title: 'Research', hotspot: true, Content: Research },
  { id: 'experience', title: 'Experience', hotspot: true, Content: Experience },
  { id: 'projects', title: 'Projects', hotspot: true, Content: Projects },
  { id: 'presentations', title: 'Presentations', hotspot: false, Content: Presentations },
  { id: 'education', title: 'Education', hotspot: false, Content: Education },
  { id: 'off-the-clock', title: 'Off the Clock', hotspot: true, Content: OffTheClock },
] as const

export type Section = typeof sections[number]
