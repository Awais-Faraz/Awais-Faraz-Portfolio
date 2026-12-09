// ============================================================
//  EDIT THIS FILE to change anything on your portfolio.
//  Empty strings ("") mean "not provided yet".
// ============================================================

export const profile = {
  name: 'Awais Faraz',
  firstName: 'AWAIS',
  lastName: 'FARAZ',
  role: 'AI Developer',
  roles: ['AI Developer', 'Python Developer', 'Machine Learning Enthusiast'],
  tagline: 'Building Intelligent Solutions. Turning Ideas Into Reality.',
  intro:
    'I am an Artificial Intelligence student and aspiring AI developer passionate about building intelligent applications, automation systems, machine learning solutions, and modern web experiences. I enjoy transforming ideas into practical software projects and continuously improving my development skills.',
  location: 'Pakistan',
  photo: './awais.jpg',
  github: 'https://github.com/Awais-Faraz',
  // TODO: put your real email here
  email: 'your.email@example.com',
  // TODO: put your real LinkedIn URL here (leave "" to show a placeholder)
  linkedin: '',
  // Replace public/Awais_Faraz_CV.pdf with your real CV (keep the same name)
  cv: './Awais_Faraz_CV.pdf',
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]

export const interests = [
  { icon: 'brain', title: 'Artificial Intelligence', text: 'Intelligent systems that solve real problems.' },
  { icon: 'chart', title: 'Machine Learning', text: 'Prediction models and data-driven applications.' },
  { icon: 'python', title: 'Python Development', text: 'Clean backends, APIs and tooling.' },
  { icon: 'bot', title: 'AI Automation', text: 'Workflows and agents that save time.' },
  { icon: 'search', title: 'SEO & Web Technologies', text: 'Auditing and optimizing websites.' },
  { icon: 'rocket', title: 'Real-World Software', text: 'Shipping practical, working projects.' },
]

export const stats = [
  { icon: 'cap', value: '3rd', label: 'SEMESTER BS AI' },
  { icon: 'rocket', value: '8', label: 'PROJECTS' },
  { icon: 'code', value: '4', label: 'LANGUAGES' },
  { icon: 'sparkle', value: 'AI', label: 'FOCUS' },
]

export const projects = [
  {
    name: 'RankPilot AI',
    badge: 'SEO · AI',
    icon: 'search',
    hue: 'blue',
    description:
      'An AI-powered SEO auditing platform that analyzes websites, identifies SEO issues, evaluates website optimization, and provides actionable recommendations.',
    tech: ['Python', 'FastAPI', 'BeautifulSoup', 'SQLAlchemy', 'SQLite'],
    github: 'https://github.com/Awais-Faraz/RankPilot-AI',
    demo: '',
  },
  {
    name: 'CareerLens AI',
    badge: 'Machine Learning',
    icon: 'compass',
    hue: 'purple',
    description:
      'An AI-based career recommendation project designed to help users explore career paths through intelligent analysis and recommendations.',
    tech: ['Python', 'Machine Learning', 'AI'],
    github: 'https://github.com/Awais-Faraz/CareerLens-AI',
    demo: '',
  },
  {
    name: 'LinkGuard AI',
    badge: 'Web Security',
    icon: 'shield',
    hue: 'green',
    description:
      'A web security-focused project designed to analyze and identify potentially suspicious links.',
    tech: ['Python', 'FastAPI', 'React', 'SQLAlchemy'],
    github: 'https://github.com/Awais-Faraz/LinkGuardAI',
    demo: '',
  },
  {
    name: 'DocuMind AI',
    badge: 'LLM App',
    icon: 'file',
    hue: 'purple',
    description:
      'An AI-powered PDF chatbot that allows users to upload documents, ask questions, and interact with document content. Also supports general AI conversations.',
    tech: ['Python', 'FastAPI', 'Ollama', 'Llama 3.2', 'Supabase'],
    github: '',
    demo: '',
  },
  {
    name: 'Student Performance Prediction',
    badge: 'Machine Learning',
    icon: 'chart',
    hue: 'blue',
    description:
      'A machine learning application that predicts student academic performance and identifies students who may be at risk.',
    tech: ['Python', 'Machine Learning', 'Pandas', 'Streamlit'],
    github: '',
    demo: 'https://awaisfaraz490-student-performance-ml.streamlit.app',
  },
  {
    name: 'Java Snake Game',
    badge: 'Java · OOP',
    icon: 'game',
    hue: 'green',
    description:
      'A classic Snake Game developed using Java and Object-Oriented Programming concepts, with an interactive interface and keyboard controls.',
    tech: ['Java', 'OOP'],
    github: '',
    demo: '',
  },
  {
    name: 'Awais AI Assistant',
    badge: 'Local AI',
    icon: 'bot',
    hue: 'blue',
    description:
      'A local AI assistant project designed to provide AI-powered assistance using locally running language models.',
    tech: ['Python', 'Ollama', 'Llama 3.2'],
    github: '',
    demo: '',
  },
  {
    name: 'Nexa Restaurant & Hotel AI Agent',
    badge: 'Automation',
    icon: 'workflow',
    hue: 'purple',
    description:
      'An AI automation project designed for restaurant and hotel workflows using n8n.',
    tech: ['n8n', 'AI Automation', 'APIs'],
    github: '',
    demo: '',
  },
]

export const skillGroups = [
  { title: 'Programming', icon: 'code', items: ['Python', 'Java', 'C++', 'JavaScript'] },
  {
    title: 'AI & Machine Learning',
    icon: 'brain',
    items: ['Artificial Intelligence', 'Machine Learning', 'Pandas', 'Scikit-learn', 'Ollama', 'LLM Applications'],
  },
  { title: 'Web Development', icon: 'globe', items: ['HTML', 'CSS', 'JavaScript', 'React', 'FastAPI'] },
  {
    title: 'Automation & SEO',
    icon: 'workflow',
    items: ['n8n', 'AI Automation', 'Technical SEO', 'On-Page SEO', 'Website Auditing'],
  },
  { title: 'Databases & Tools', icon: 'db', items: ['SQLite', 'Supabase', 'Git', 'GitHub', 'VS Code'] },
]

export const education = {
  degree: 'Bachelor of Science in Artificial Intelligence (BS AI)',
  status: 'Currently studying — 3rd Semester',
  location: 'Pakistan',
}

export const journey = [
  {
    icon: 'cap',
    title: 'BS Artificial Intelligence',
    sub: 'Student · 3rd Semester',
    text: 'Building a strong foundation in programming, data structures and the core ideas behind AI.',
    tags: ['Python', 'C++', 'AI Fundamentals'],
  },
  {
    icon: 'brain',
    title: 'Machine Learning Projects',
    sub: 'Independent projects',
    text: 'Built prediction and recommendation projects such as Student Performance Prediction and CareerLens AI.',
    tags: ['Pandas', 'Scikit-learn', 'Streamlit'],
  },
  {
    icon: 'server',
    title: 'Python Backend Development',
    sub: 'Independent projects',
    text: 'Developed API-driven applications with FastAPI, SQLAlchemy and SQLite behind RankPilot AI and LinkGuard AI.',
    tags: ['FastAPI', 'SQLAlchemy', 'SQLite'],
  },
  {
    icon: 'search',
    title: 'SEO Auditing Tools',
    sub: 'Independent projects',
    text: 'Created RankPilot AI to analyze websites, spot SEO issues and suggest actionable improvements.',
    tags: ['Technical SEO', 'On-Page SEO'],
  },
  {
    icon: 'bot',
    title: 'AI Apps & Automation',
    sub: 'Independent projects',
    text: 'Working with local LLMs through Ollama and automating workflows with n8n.',
    tags: ['Ollama', 'Llama 3.2', 'n8n'],
  },
]
