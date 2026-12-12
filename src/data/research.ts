export interface ResearchEntry {
  title: string
  shortTitle?: string
  year?: string
  venue: string
  kind: string
  summary?: string
  doi?: string
  links?: { label: string; href: string }[]
  outputs?: { title: string; venue: string; label: string; href: string }[]
  authors?: string
  image?: string
  imageAlt?: string
}

export const researchEntries: ResearchEntry[] = [
  {
    title: 'BiomeTrail: a provenance-gated biomedical knowledge graph',
    shortTitle: 'BiomeTrail',
    venue: 'MGH & Harvard Medical School',
    year: '2026',
    kind: 'Two first-author NeurIPS workshop posters',
    summary: 'I built BiomeTrail so you can click a connection between a microbe and its host and read the exact sentence behind it. If two studies disagree, you can see both.',
    links: [{ label: 'BiomeTrail', href: 'https://biometrail.com' }],
    outputs: [
      {
        title: 'Demo: Preserving Evidence, Context, and Disagreement in Mechanistic Microbe-Host Graph QA',
        venue: 'NeurIPS 2026 Workshop GenAI4Health · Demonstration Paper Track · Poster',
        label: 'GenAI4Health',
        href: 'https://neurips.cc/virtual/2026/loc/sydney/177616',
      },
      {
        title: 'Bounded Verification and Asymmetric Recoverability in Biomedical Knowledge-Graph Construction',
        venue: 'NeurIPS 2026 Workshop AI4Science · Poster',
        label: 'AI4Science',
        href: 'https://neurips.cc/virtual/2026/loc/sydney/156546',
      },
    ],
    authors: 'Junseong Lee, Young-Tak Kim, Hyunji Kim, Niranjan Kulkarni, Emma Skybova, Victoria Kim, Jonathan Sheejin Choi, Synho Do',
    image: '/images/projects/biometrail.webp',
    imageAlt: 'BiomeTrail graph explorer showing a microbe–metabolite relationship and its source evidence',
  },
  {
    title: 'Expertise modulates automation bias and sentinel behavior in human-AI collaborative diagnosis of neonatal pneumoperitoneum',
    shortTitle: 'Automation bias in neonatal diagnosis',
    year: '2026',
    kind: 'First-author publication',
    venue: 'npj Digital Medicine',
    summary: 'We asked 14 readers to look for signs of pneumoperitoneum on neonatal X-rays. Across 1,750 decisions, we studied when readers caught an AI’s mistakes and when they went along with them.',
    doi: '10.1038/s41746-026-03399-3',
    links: [
      { label: 'Code', href: 'https://github.com/junjslee/neonatal-ai-reliability' },
      { label: 'Sandbox', href: 'https://neonatal-ai-sandbox.pages.dev/' },
    ],
    image: '/images/projects/rad-dino-architecture.webp',
    imageAlt: 'RAD-DINO classifier with LoRA adapters for neonatal abdominal radiographs',
  },
  {
    title: 'Automated landmark detection and view positioning assessment of shoulder Grashey view radiographs using cascade deep learning: A dual-center validation study',
    shortTitle: 'Shoulder landmark detection',
    year: '2026',
    kind: 'Co-authored publication',
    doi: '10.1002/mp.70285',
    venue: 'Medical Physics',
    summary: 'We used RetinaNet and U-Net to locate 14 landmarks on shoulder X-rays and check whether the patient was positioned correctly for a Grashey view. We tested the method at two centers.',
    image: '/images/projects/shoulder-cascade-architecture.webp',
    imageAlt: 'Two-stage cascade for locating shoulder landmarks and scoring radiograph positioning',
  },
  {
    title: 'Preserving independent judgment and verification beyond de-skilling in clinical and agentic AI systems',
    venue: 'npj Digital Medicine',
    kind: 'Under revision',
    authors: 'Yoojin Nam, Jeongsoo Yoon, Hee Sang Oh, Dong Yeong Kim, Junseong Lee et al.',
  },
  {
    title: 'Beyond explainability: a multi-dimensional framework for behavioral acceptability and role separation in medical AI',
    venue: 'Narrative review',
    kind: 'Manuscript in preparation',
    authors: 'Junseong Lee et al.',
  },
]

export const conferencePosters: ResearchEntry[] = [
  {
    title: 'When a good AUC misleads: quantifying physician-AI interaction with optimized and biased models in pediatric radiology',
    venue: 'IPR Congress',
    year: '2026',
    kind: 'Poster · Abdomen',
    summary: 'Presented by Hee Mang Yoon.',
    authors: 'Junseong Lee et al.',
  },
  {
    title: 'Representation-focused batch sampling enhances performance of efficiently adapted foundation model for detecting neonatal pneumoperitoneum on cross-table lateral radiographs',
    venue: 'RSNA',
    year: '2025',
    kind: 'Poster · Imaging Informatics',
    authors: 'Junseong Lee et al.',
  },
]

export const presentations: ResearchEntry[] = [
  ...researchEntries.flatMap(entry => (entry.outputs ?? []).map(paper => ({
    title: paper.title,
    year: entry.year,
    venue: paper.venue,
    authors: entry.authors,
    links: [{ label: 'Poster listing', href: paper.href }],
    kind: 'First author',
  }))),
  ...conferencePosters,
]
