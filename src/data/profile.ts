import { channel } from './mixes'

export const profile = {
  name: 'Junseong Lee',
  portrait: '/images/devils-lake-900.jpg',
  headline: 'Biomedical AI research & software',
  studies: 'Finance + Data Science · UIUC ’27',
  background: 'I study how people make decisions with AI and build tools that let them question the answers they get.',
  bio: [
    'I grew up in Seoul and Saratoga, California. I’m studying Finance + Data Science at the University of Illinois Urbana-Champaign, with a minor in Computer Science.',
    'I often think I understand something until I try to build it. Writing code makes me spell out my assumptions. Watching someone else use it shows me which ones I didn’t know I was making.',
    'During my military service in Korea, I could sit down with the soldiers who used the software I wrote. That interest in how people use tools took me into clinical AI at Asan Medical Center. At Harvard Medical School and Massachusetts General Hospital, I built BiomeTrail to help researchers trace how gut microbes might influence disease.',
    'One question follows me from medical imaging to the AI agents I use to write code. If we learn by doing, how do we develop the judgment to check work we’ve handed off?',
  ],
  email: 'junseong.lee652@gmail.com',
  links: {
    github: 'https://github.com/junjslee',
    linkedin: 'https://www.linkedin.com/in/junseong-lee',
    youtube: channel.url,
    scholar: 'https://scholar.google.com/citations?user=Rk5c1HYAAAAJ&hl=en&oi=ao',
  },
  resumes: [
    { name: 'Academic', href: '/documents/resume_acad.pdf' },
    { name: 'Industry', href: '/documents/resume_ind.pdf' },
  ],
  hometown: 'Saratoga, CA && Seoul, Korea',
  hobbies: 'DJing, french billiards, gomoku, soccer',
  registered: 'Registered to: Junseong Lee',
} as const

interface Role {
  title: string
  org: string
  orgHref?: string
  note?: string
  dates: string
  location: string
  bullets: string[]
}

export const education = {
  school: 'University of Illinois Urbana-Champaign',
  degree: 'B.S. in Finance + Data Science · Computer Science minor',
  dates: 'Expected May 2027',
  detail: 'GPA 3.77 / 4.00',
}

export const roles: Role[] = [
  {
    title: 'AI Research Intern',
    org: 'Harvard Medical School and Massachusetts General Hospital · LMIC',
    orgHref: 'https://lmic.mgh.harvard.edu/',
    note: 'PI: Synho Do',
    dates: 'May 2026 – Aug 2026',
    location: 'Boston, MA',
    bullets: [
      'I built BiomeTrail from the literature search through the interactive 3D explorer. The pipeline screened over 240,000 papers, matched biological terms to standard identifiers and checked each proposed relationship against its source sentence.',
      'I evaluated which evidence the pipeline lost during filtering and how to answer questions without losing the source of each claim. Both studies were accepted as first-author posters at NeurIPS 2026 workshops.',
    ],
  },
  {
    title: 'AI Research Engineer',
    org: 'MI2RL, Asan Medical Center',
    orgHref: 'https://www.mi2rl.co/',
    note: 'Intern through Aug 2025 · PI: Namkug Kim',
    dates: 'Feb 2025 – Feb 2026',
    location: 'Seoul, South Korea',
    bullets: [
      'I adapted RAD-DINO with LoRA for neonatal pneumoperitoneum detection. With a custom batch sampler, the model’s external AUROC improved from 0.916 to 0.948.',
      'I co-designed a crossover study with 14 clinicians and analyzed 1,750 decisions to measure how expertise affects reliance on AI. I was first author on the npj Digital Medicine paper and built a sandbox where trainees can practice challenging AI advice.',
      'In a separate project, I combined 3D CT scans and clinical data to model survival after liver transplantation.',
    ],
  },
  {
    title: 'Undergraduate Researcher',
    org: 'MONET Lab, UIUC',
    orgHref: 'https://monet.cs.illinois.edu/',
    note: 'PI: Klara Nahrstedt',
    dates: 'Dec 2025 – May 2026',
    location: 'Urbana, IL',
    bullets: [
      'I designed Gaze-VQA to test whether vision-language models can follow a person’s gaze across camera views. I built the benchmark and scoring system around four tasks, including what someone can see from a given viewpoint.',
    ],
  },
  {
    title: 'Squad Leader and Software Engineer',
    org: '8th United States Army (2ID KATUSA)',
    dates: 'Oct 2023 – Apr 2025',
    location: 'Camp Humphreys, South Korea',
    bullets: [
      'I led 12 soldiers and served as a liaison between U.S. and Korean commands. I also built a registration app that my battalion used to organize 32 events for more than 800 participants.',
    ],
  },
]

export const recognitions = [
  { name: 'Fred S. Bailey Scholarship', year: '2026', detail: '$3,000 for academic merit and leadership potential · YMCA / UIUC' },
  { name: 'Woojin Scholarship', year: '2026', detail: 'National recipient ($1,500) for excellence in STEM and community service · KSEA' },
  { name: 'Army Commendation Medal', year: '2025', detail: 'Proactive efforts to streamline battalion workflow · 2ID, 8th U.S. Army' },
  { name: 'Army Achievement Medal', year: '2024', detail: 'Outstanding performance, Freedom Shield field exercise · 2ID, 8th U.S. Army' },
]

export const skills = [
  { group: 'Languages', items: 'Python, C++, SQL, Java, Bash, Git' },
  { group: 'AI / ML', items: 'PyTorch, CUDA, LangChain, MONAI, scikit-learn, HuggingFace, OpenCV, Ollama' },
  { group: 'Tools & Platforms', items: 'Docker, Slurm, AWS, Neo4j, Linux, Cloudflare' },
]
