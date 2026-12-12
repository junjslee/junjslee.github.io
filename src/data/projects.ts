export interface ProjectEntry {
  title: string
  description: string
  techStack: string[]
  category: string
  /** Omitted when the source is not public. */
  repoLink?: string
  liveLink?: string
}

export const projects: ProjectEntry[] = [
  {
    title: "episteme",
    description: "I built episteme to make my coding agents write down what they’re assuming before they push code or deploy it. When a similar decision comes up, the agent can look back at what went wrong last time.",
    techStack: ["Python", "Claude Code", "TypeScript", "Next.js", "Vercel"],
    repoLink: "https://github.com/junjslee/episteme",
    liveLink: "https://www.epistemekernel.com/",
    category: "Agent OS",
  },
  {
    title: "Gaze-VQA: Multi-View Spatial Reasoning Benchmark",
    description: "Can a model tell what someone is looking at when the camera angle changes? At UIUC’s MONET Lab, I built a benchmark with 3,404 questions across 851 scenes to find out.",
    techStack: ["Python", "Vision-Language Models", "Benchmark design", "LLM-as-a-Judge"],
    category: "Benchmark",
  },
  {
    title: "2nd Infantry Division / 8th U.S. Army event app",
    description: "During my KATUSA service, I wrote an app to handle sign-ups for our battalion. We used it for 32 events with over 800 participants. It cut manual reconciliation by 75% and data-entry errors by 95%.",
    techStack: ["Python (Flask, SMTP, pandas)", "HTML, CSS, JavaScript", "OAuth2", "AWS EC2", "Nginx", "Gunicorn"],
    repoLink: "https://github.com/junjslee/UMTauto",
    category: "Operations",
  },
  {
    title: "3D-VLM radiology report generation",
    description: "Our team, Pneumo-Lingo, placed fourth among 160+ teams in the MICCAI 2025 challenge. I prepared instruction data and built a pipeline to classify findings from six organ systems.",
    techStack: ["LangChain", "Llama-8B", "GPT-4o mini"],
    category: "Medical imaging",
  },
  {
    title: "Heart Disease Prediction using UCI Medical Data",
    description: "I used the UCI heart disease dataset to explore how different models, including nonparametric ones, classify patients.",
    techStack: ["Python", "pandas", "numpy", "matplotlib", "scikit-learn", "Statistical Modeling"],
    repoLink: "https://github.com/junjslee/ml_heart_disease_prediction",
    category: "ML",
  },
  {
    title: "Facial Recognition using PCA",
    description: "In linear algebra, I used principal component analysis to see how much information I could strip out of a face and still recognize it.",
    techStack: ["Dimensionality Reduction", "Linear Algebra", "Statistical Modeling"],
    repoLink: "https://github.com/junjslee/facial_recognition_pca/blob/main/PCA-FacialRecognition.ipynb",
    category: "Linear algebra",
  },
  {
    title: "S&P Index Prediction using Macroeconomic Indicators",
    description: "For my first statistical modeling project, I used 15 macroeconomic indicators from TradingView to see how well I could predict the S&P 500.",
    techStack: ["Time Series Analysis", "Linear Regression", "Augmented Dickey-Fuller Test", "Granger Causality Test"],
    repoLink: "https://github.com/junjslee/Predicting-S-P-500-Market-Trends-using-Macro-Economic-Indicators-with-Python/blob/master/Python-SPX%20Prediction%20using%20Macro-Economic%20Indicators.ipynb",
    category: "Finance",
  },
]

export const funBuilds = [
  {
    title: "Will You Be My Valentine?",
    description: "Made a website for my partner with Bugcat-Capoo GIFs.",
    techStack: ["HTML, CSS, JavaScript"],
    repoLink: "https://github.com/junjslee/will-you-be-my-valentine",
    category: "Web App",
  },
]
