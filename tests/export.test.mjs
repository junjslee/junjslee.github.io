import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const html = route => readFileSync(`out/${route}index.html`, 'utf8')
const structuredData = page =>
  [...page.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
    .map(match => JSON.parse(match[1]))

test('the home page has a usable profile and both résumé choices before hydration', () => {
  const home = html('')
  const types = structuredData(home).map(item => item['@type'])
  for (const type of ['Person', 'WebSite', 'ProfilePage']) assert.ok(types.includes(type), type)
  assert.ok(structuredData(home).find(item => item['@type'] === 'Person').sameAs.some(link => link.includes('citations?user=Rk5c1HYAAAAJ')))
  assert.match(home, /<h1>Junseong Lee<\/h1>/)
  for (const href of ['/research/', '/projects/', '/documents/resume_acad.pdf', '/documents/resume_ind.pdf']) {
    assert.ok(home.includes(`href="${href}"`), href)
    if (href.endsWith('.pdf')) assert.equal(readFileSync('out' + href).toString('ascii', 0, 4), '%PDF')
  }
})

test('the published studies and both workshop posters stay discoverable', () => {
  const research = html('research/')
  const data = structuredData(research)
  const papers = data.flatMap(item => item.itemListElement?.map(entry => entry.item) ?? item)
    .filter(item => item['@type'] === 'ScholarlyArticle')
  for (const id of ['10.1038/s41746-026-03399-3', '10.1002/mp.70285', 'sydney/177616', 'sydney/156546']) {
    const paper = papers.find(item => item.url?.endsWith(id))
    assert.ok(paper, id)
    assert.ok(research.includes(`href="${paper.url}"`), id)
  }
  assert.match(research, /Under revision/)
  assert.match(research, /Manuscript in preparation/)
})

test('the engineering index keeps personal builds separate', () => {
  const projects = html('projects/')
  for (const name of ['episteme', 'Gaze-VQA', 'UMTauto', 'ml_heart_disease_prediction']) {
    assert.ok(projects.includes(name), name)
  }
  assert.doesNotMatch(projects, /Will You Be My Valentine/)
})

test('presentations have their own section with four posters', () => {
  const [research, presentations] = html('research/').split('<h2>Presentations</h2>')
  assert.ok(presentations)
  assert.equal(presentations.match(/<article /g)?.length, 4)
  for (const title of ['Demo: Preserving Evidence', 'Bounded Verification', 'When a good AUC', 'Representation-focused batch sampling']) {
    assert.ok(presentations.includes(title))
    assert.ok(!research.split('<main')[1].includes(title))
  }
})

test('the exported profile and browser icons use the new portrait', () => {
  const person = structuredData(html('')).find(item => item['@type'] === 'Person')
  assert.equal(new URL(person.image).pathname, '/images/jun_devils_lake.jpg')
  assert.ok(!readFileSync('out/images/jun_devils_lake.jpg').includes('Exif\0\0'))
  for (const page of ['', 'research/', 'projects/']) {
    assert.match(html(page), /rel="icon" href="\/favicon\.ico/)
    assert.match(html(page), /rel="apple-touch-icon" href="\/apple-touch-icon.png"/)
  }
  const icon = readFileSync('out/favicon.ico')
  assert.equal(icon.readUInt16LE(2), 1)
  assert.ok(icon.readUInt16LE(4) >= 2)
})

test('the static introduction describes current studies and past research', () => {
  const home = html('')
  assert.match(home, /Biomedical AI research/)
  assert.match(home, /UIUC ’27/)
  assert.match(home, /Asan Medical Center/)
  assert.match(home, /BiomeTrail/)
  assert.doesNotMatch(home, /I go by Jun|Research Intern @/)
})
