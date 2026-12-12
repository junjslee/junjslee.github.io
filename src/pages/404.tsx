import Head from 'next/head'
import Link from 'next/link'
import { SITE_NAME } from '../lib/site'

export default function NotFound() {
  return (
    <>
      <Head>
        <title>{`Page not found — ${SITE_NAME}`}</title>
        <meta name="robots" content="noindex,follow" />
      </Head>
      <main className="document index-page">
        <div className="meta">404 · {SITE_NAME}</div>
        <h1>Page not found</h1>
        <nav className="links">
          <Link href="/">Interactive Lab</Link>
          <Link href="/research/">Research</Link>
          <Link href="/projects/">Projects</Link>
        </nav>
      </main>
    </>
  )
}
