import { Html, Head, Main, NextScript } from 'next/document'

/* Supplies the language on the html element. Without a custom document Next
   renders a bare <html>, which leaves screen readers guessing at
   pronunciation and drops a signal search engines use. */
export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href="/sprout.png" type="image/png" sizes="64x64" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=sprout" sizes="180x180" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
