import { channel } from './mixes'

export const profile = {
  name: 'Junseong Lee',
  portrait: '/images/devils-lake-900.jpg',
  headline: 'Biomedical AI research & software',
  studies: 'Finance + Data Science · UIUC ’27',
  background: 'I grew up in Seoul and Saratoga, California. I build software and study how people use AI in medicine and research.',
  bio: [
    'I grew up in Seoul and Saratoga, California. I’m studying Finance + Data Science at the University of Illinois Urbana-Champaign, with a minor in Computer Science.',
    'I like building software for people I work with. During my military service in Korea, I wrote an app my battalion used to organize 32 events.',
    'At Asan Medical Center, I studied how AI influences clinical judgment. At Harvard Medical School and Massachusetts General Hospital, I built BiomeTrail, a knowledge graph that helps researchers explore how gut microbes affect human health.',
    'I’m interested in how people can check the work of AI agents, especially when writing code or making sense of scientific papers. Outside of work, I play soccer and DJ as SEØNG.',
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
    title: 'AI / ML Research Intern',
    org: 'Harvard Medical School and Massachusetts General Hospital · LMIC',
    orgHref: 'https://lmic.mgh.harvard.edu/',
    note: 'PI: Synho Do',
    dates: 'May 2026 – Aug 2026',
    location: 'Boston, MA',
    bullets: [
      'I built BiomeTrail’s extraction pipeline and its 3D interface. The pipeline screened over 240,000 papers and linked 162,000 relationships in Neo4j to their sources.',
      'I was first author on two papers accepted for poster presentation at NeurIPS 2026 workshops.',
    ],
  },
  {
    title: 'AI Research Engineer Intern',
    org: 'MI2RL, Asan Medical Center',
    orgHref: 'https://www.mi2rl.co/',
    note: 'PI: Namkug Kim',
    dates: 'Feb 2025 – Feb 2026',
    location: 'Seoul, South Korea',
    bullets: [
      'I developed a model for detecting neonatal pneumoperitoneum and evaluated it on radiographs from 11 hospitals.',
      'I led the modeling and analysis for our study of 1,750 diagnostic decisions, published in npj Digital Medicine. I also built a training sandbox for clinicians.',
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
      'I designed Gaze-VQA around four tasks, from identifying a person’s gaze target to deciding what they could see from another angle.',
    ],
  },
  {
    title: 'Squad Leader and Software Engineer',
    org: '8th United States Army (2ID KATUSA)',
    dates: 'Oct 2023 – Apr 2025',
    location: 'Camp Humphreys, South Korea',
    bullets: [
      'I led 12 soldiers, supported our network during joint exercises and wrote the web app we used to run battalion events.',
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
