export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  github: string;
  live: string;
  accent: 'ember' | 'ice';
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  focus: string;
  summary: string;
  tags: string[];
}

export interface SkillGroup {
  category: string;
  direction: 'left' | 'right';
  items: string[];
}

export const PROFILE = {
  name: 'Uttam Rawat',
  role: 'AI Engineer / Software Developer',
  education: {
    degree: 'B.Tech in Computer Science and Engineering',
    college: 'THDC Institute of Hydropower Engineering and Technology, Tehri',
    graduation: '2027',
  },
  location: 'Uttarakhand, India',
  email: 'uttamrawat2004@gmail.com',
  github: 'https://github.com/the-introvert20',
  linkedin: 'https://linkedin.com/in/uttam-rawat-2137bb340',
  resume: '/resume.pdf',
  portrait: '/portrait.webp',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'offset-io',
    index: '01',
    title: 'offset.io',
    tagline: 'Carbon intelligence with auditable math',
    description:
      'Carbon intelligence platform with transparent emissions calculations, regional factors, uncertainty estimates and reduction planning.',
    highlights: [
      'Transparent emissions formulas with region-aware conversion factors',
      'Uncertainty range estimation alongside actionable reduction planning',
      'Full-stack TypeScript & Prisma architecture backed by Vitest coverage',
    ],
    stack: ['Next.js', 'TypeScript', 'Prisma', 'SQLite', 'Tailwind CSS', 'Vitest'],
    github: 'https://github.com/the-introvert20/offset.io',
    live: 'https://offset-io-run.vercel.app/',
    accent: 'ember',
  },
  {
    id: 'lecturemind-ai',
    index: '02',
    title: 'LectureMind.AI',
    tagline: 'Turn raw lectures into grounded study systems',
    description:
      'AI-powered lecture assistant that converts recordings into notes, flashcards, quizzes and searchable content using transcription and RAG.',
    highlights: [
      'Speech-to-text pipeline powered by Whisper for lecture recordings',
      'Semantic chunking and vector retrieval using SentenceTransformers & FAISS',
      'Generates structured notes, active-recall flashcards, and quizzes',
    ],
    stack: ['Python', 'Streamlit', 'Whisper', 'SentenceTransformers', 'FAISS'],
    github: 'https://github.com/the-introvert20/LectureMind.AI',
    live: 'https://lecturemindai-najuzbv6topc4zgedyafxh.streamlit.app/',
    accent: 'ice',
  },
  {
    id: 'hydrosathi',
    index: '03',
    title: 'HydroSathi',
    tagline: 'Multilingual groundwater intelligence & voice replies',
    description:
      'Multilingual groundwater information assistant using structured data, LLMs, analytics and voice replies.',
    highlights: [
      'Queries structured groundwater datasets with interactive Plotly analytics',
      'Flexible LLM inference supporting both Groq cloud and local Ollama',
      'Accessible multilingual voice responses synthesized via gTTS',
    ],
    stack: ['Python', 'Streamlit', 'Pandas', 'Plotly', 'Groq', 'Ollama', 'gTTS'],
    github: 'https://github.com/the-introvert20/HydroSathi2',
    live: 'https://introvertshydrosathi.streamlit.app/',
    accent: 'ember',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: '1m1b',
    organization: '1M1B',
    role: 'AI for Sustainability Virtual Intern',
    focus: 'Applied AI & Sustainability',
    summary:
      'Explored practical AI workflows for sustainability challenges, focusing on measurable impact and structured problem framing.',
    tags: ['AI for Good', 'Sustainability', 'Applied ML'],
  },
  {
    id: 'pegasystems',
    organization: 'Pegasystems',
    role: 'Low-Code Development Intern',
    focus: 'Enterprise Workflow Automation',
    summary:
      'Built and configured case-driven enterprise workflows using Pega low-code tooling, business rules, and data models.',
    tags: ['Pega', 'Low-Code', 'Workflow Automation'],
  },
  {
    id: 'edunet-ibm',
    organization: 'Edunet Foundation / IBM SkillsBuild',
    role: 'Emerging Technologies Intern, AI & Cloud',
    focus: 'Cloud & Foundation Models',
    summary:
      'Developed cloud-backed AI prototypes leveraging IBM Cloud, IBM watsonx.ai, and IBM Granite models.',
    tags: ['IBM watsonx.ai', 'IBM Granite', 'IBM Cloud'],
  },
];

export interface ToolkitRow {
  index: string;
  label: string;
  pills: string[];
}

export const TOOLKIT_ROWS: ToolkitRow[] = [
  {
    index: '01',
    label: 'Languages',
    pills: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'C', 'C++'],
  },
  {
    index: '02',
    label: 'Frontend',
    pills: ['React', 'Next.js', 'Tailwind CSS', 'Streamlit'],
  },
  {
    index: '03',
    label: 'Backend & data',
    pills: ['REST APIs', 'Prisma', 'SQLite', 'Pandas', 'NumPy', 'Plotly', 'Google OAuth 2.0'],
  },
  {
    index: '04',
    label: 'AI / ML',
    pills: ['RAG', 'FAISS', 'SentenceTransformers', 'Whisper', 'Ollama', 'Groq', 'IBM watsonx.ai', 'IBM Granite', 'Watson Assistant'],
  },
  {
    index: '05',
    label: 'Tools & platforms',
    pills: ['Git', 'GitHub', 'VS Code', 'Vitest', 'Pega', 'IBM Cloud'],
  },
];

export const SKILL_MARQUEE_ROWS: SkillGroup[] = [
  {
    category: 'Languages & Frontend',
    direction: 'left',
    items: [
      'Python',
      'TypeScript',
      'JavaScript',
      'SQL',
      'C',
      'C++',
      'React',
      'Next.js',
      'Tailwind CSS',
      'Streamlit',
    ],
  },
  {
    category: 'AI / ML & Retrieval',
    direction: 'right',
    items: [
      'RAG',
      'FAISS',
      'SentenceTransformers',
      'Whisper',
      'Groq',
      'Ollama',
      'IBM watsonx.ai',
      'IBM Granite',
    ],
  },
  {
    category: 'Backend, Data & Tools',
    direction: 'left',
    items: [
      'Prisma',
      'SQLite',
      'REST APIs',
      'Pandas',
      'NumPy',
      'Plotly',
      'Google OAuth',
      'Git',
      'GitHub',
      'VS Code',
      'Vitest',
      'Pega',
      'IBM Cloud',
    ],
  },
];

export const CREDENTIALS = [
  'B.Tech CSE — THDC-IHET, Tehri (Class of 2027)',
  '1M1B — AI for Sustainability Virtual Intern',
  'Pegasystems — Low-Code Development Intern',
  'Edunet Foundation / IBM SkillsBuild — AI & Cloud Intern',
];
