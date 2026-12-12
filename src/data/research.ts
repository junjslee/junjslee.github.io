export interface ResearchEntry {
  title: string
  shortTitle?: string
  year?: string
  venue: string
  kind: string
  summary?: string
  details?: string[]
  doi?: string
  links?: { label: string; href: string }[]
  outputs?: { title: string; venue: string; label: string; href: string }[]
  authors?: string
  image?: string
  imageAlt?: string
}

export const researchEntries: ResearchEntry[] = [
  {
    title: 'BiomeTrail: tracing how gut microbes may influence human disease',
    shortTitle: 'BiomeTrail',
    venue: 'MGH & Harvard Medical School',
    year: '2026',
    kind: 'Two first-author NeurIPS workshop posters',
    summary: 'How might a gut microbe contribute to disease? The answer can span several papers. One identifies a metabolite the microbe produces, another describes the receptor it activates, and a third links that receptor to a disease pathway.',
    details: [
      'I built BiomeTrail to connect those steps in a searchable knowledge graph. Researchers can trace a proposed mechanism back to the evidence for each link and see where studies disagree. I also studied how to catch valid evidence that automated filters discard before it reaches the graph.',
    ],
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
    shortTitle: 'AI-assisted diagnosis in the NICU',
    year: '2026',
    kind: 'First-author publication',
    venue: 'npj Digital Medicine',
    summary: 'A model can score well on a test set and still lead a clinician astray. We studied this risk in the diagnosis of neonatal pneumoperitoneum, where free air in a newborn’s abdomen can signal a bowel perforation.',
    details: [
      'I fine-tuned RAD-DINO with LoRA to detect free air on X-rays and designed a batch sampler that showed the model rare cases more often. It achieved an AUROC of 0.948 on 125 X-rays from 11 other hospitals.',
      'In a retrospective study, 14 clinicians read X-rays unaided, with the reliable model, or with a model trained to make systematic errors. Radiology residents accepted 52% of the reliable model’s incorrect suggestions. That’s why we need to evaluate the clinician and AI together, especially on the cases the model gets wrong.',
    ],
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
