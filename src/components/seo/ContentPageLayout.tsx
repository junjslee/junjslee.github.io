import Head from 'next/head'
import Link from 'next/link'
import React from 'react'
import { SITE_IMAGE, SITE_NAME, SITE_URL } from '../../lib/site'

interface ContentPageLayoutProps {
  title: string
  description: string
  canonicalPath: string
  heading: string
  intro: string
  /** Absolute or root-relative image used for link previews on this page. */
  socialImage?: string
  socialImageAlt?: string
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>
  children: React.ReactNode
}

const ContentPageLayout: React.FC<ContentPageLayoutProps> = ({
  title,
  description,
  canonicalPath,
  heading,
  intro,
  socialImage,
  socialImageAlt,
  jsonLd,
  children,
}) => {
  const canonicalUrl = `${SITE_URL}${canonicalPath}`
  const previewImage = socialImage
    ? socialImage.startsWith('http')
      ? socialImage
      : `${SITE_URL}${socialImage}`
    : SITE_IMAGE
  const jsonLdEntries = Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : []

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={previewImage} />
        <meta property="og:image:alt" content={socialImageAlt ?? heading} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="en_US" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={previewImage} />
        <meta name="twitter:image:alt" content={socialImageAlt ?? heading} />
        <link rel="canonical" href={canonicalUrl} />
        {jsonLdEntries.map((entry, index) => (
          <script
            key={`${canonicalPath}-${index}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(entry) }}
          />
        ))}
      </Head>

      <main className="document index-page">
        <nav className="links" aria-label="Site sections">
          <Link href="/">{SITE_NAME}</Link>
          <Link href="/?view=profile">Full Profile</Link>
          <Link href="/research/">Research</Link>
          <Link href="/projects/">Projects</Link>
        </nav>
        <h1>{heading}</h1>
        <p>{intro}</p>
        {children}
      </main>
    </>
  )
}

export default ContentPageLayout
