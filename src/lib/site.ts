import { profile } from '../data/profile'

export const SITE_URL = 'https://junjslee.github.io'
export const SITE_NAME = profile.name
export const SITE_DESCRIPTION =
  'Junseong Lee studies Finance + Data Science at UIUC. His biomedical AI research spans clinical decision-making at Asan Medical Center and BiomeTrail at Mass General and Harvard Medical School.'
/** Landscape card for link previews. A portrait crops badly at 1.91:1. */
export const SITE_IMAGE = `${SITE_URL}/images/og-card.jpg`
export const SITE_PORTRAIT = SITE_URL + profile.portrait
export const SITE_SAME_AS = [profile.links.github, profile.links.linkedin, profile.links.youtube, profile.links.scholar]

/** Reused by every page so breadcrumbs stay consistent. */
export function breadcrumbJsonLd(trail: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((step, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: step.name,
      item: `${SITE_URL}${step.path}`,
    })),
  }
}
