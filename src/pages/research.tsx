import { Presentations, Research } from '../components/PortfolioContent'
import type { NextPage } from 'next'
import ContentPageLayout from '../components/seo/ContentPageLayout'
import { conferencePosters, researchEntries } from '../data/research'
import { breadcrumbJsonLd, SITE_URL } from '../lib/site'

const ResearchPage: NextPage = () => {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Research by Junseong Lee',
    itemListElement: [...researchEntries, ...conferencePosters].map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': entry.doi ? 'ScholarlyArticle' : 'CreativeWork',
        name: entry.title,
        description: entry.summary,
        url: entry.doi ? `https://doi.org/${entry.doi}` : entry.links?.[0].href ?? `${SITE_URL}/research/`,
        ...(entry.doi ? { identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: entry.doi } } : {}),
        datePublished: entry.year,
        isPartOf: entry.venue,
        ...(entry.image ? { image: `${SITE_URL}${entry.image}` } : {}),
        ...(entry.authors
          ? { author: entry.authors.replace(/ et al\.$/, '').split(', ').map((name) => ({ '@type': 'Person', name })) }
          : { author: { '@type': 'Person', '@id': `${SITE_URL}/#person`, name: 'Junseong Lee' } }),
      },
    })),
  }

  /* Each paper that came out of a line of work gets its own ScholarlyArticle,
     so a search for the paper title can land here, not just the project. */
  const papersJsonLd = researchEntries.flatMap((entry) =>
    (entry.outputs ?? []).map((output) => ({
      '@context': 'https://schema.org',
      '@type': 'ScholarlyArticle',
      headline: output.title,
      name: output.title,
      isPartOf: output.venue,
      datePublished: entry.year,
      url: output.href ?? `${SITE_URL}/research/`,
      about: entry.title,
      author: (entry.authors ?? 'Junseong Lee')
        .split(', ')
        .map((name) =>
          name === 'Junseong Lee'
            ? { '@type': 'Person', '@id': `${SITE_URL}/#person`, name }
            : { '@type': 'Person', name }
        ),
    }))
  )

  const breadcrumbs = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Research', path: '/research/' },
  ])

  return (
    <ContentPageLayout
      title="Junseong Lee — Research & Publications"
      description="Research by Junseong Lee: BiomeTrail (two NeurIPS 2026 workshop posters), neonatal pneumoperitoneum human-AI study, and medical imaging publications."
      canonicalPath="/research/"
      heading="Research"
      intro="I study how clinicians make decisions with AI and how researchers can trace a proposed biological mechanism across many papers."
      socialImage="/images/projects/biometrail-card.jpg"
      socialImageAlt="The BiomeTrail knowledge-graph interface showing an edge and its source evidence."
      jsonLd={[jsonLd, ...papersJsonLd, breadcrumbs]}
    >
      <Research />
      <section id="presentations">
        <h2>Presentations</h2>
        <Presentations />
      </section>
    </ContentPageLayout>
  )
}

export default ResearchPage
