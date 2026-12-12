import { Projects } from '../components/PortfolioContent'
import type { NextPage } from 'next'
import ContentPageLayout from '../components/seo/ContentPageLayout'
import { projects } from '../data/projects'
import { breadcrumbJsonLd, SITE_URL } from '../lib/site'

const ProjectsPage: NextPage = () => {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Projects by Junseong Lee',
    itemListElement: projects.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'SoftwareSourceCode',
        name: project.title,
        description: project.description,
        codeRepository: project.repoLink,
        programmingLanguage: project.techStack.join(', '),
        url: project.repoLink ?? project.liveLink,
        author: { '@type': 'Person', '@id': `${SITE_URL}/#person`, name: 'Junseong Lee' },
      },
    })),
  }

  const breadcrumbs = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects/' },
  ])

  return (
    <ContentPageLayout
      title="Junseong Lee — Projects"
      description="Projects by Junseong Lee across software, machine learning, quantitative analysis, and applied systems work."
      canonicalPath="/projects/"
      heading="Projects"
      intro="Software, machine learning benchmarks and quantitative finance projects."
      jsonLd={[jsonLd, breadcrumbs]}
    >
      <Projects />
    </ContentPageLayout>
  )
}

export default ProjectsPage
