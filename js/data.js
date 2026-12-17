/**
 * Single source of truth for all portfolio content.
 * Pure ES module (no browser globals) so both the frontend and /api/chat share exact facts.
 */
export const PORTFOLIO_DATA = {
  profile: {
    name: 'Sanika Parab',
    role: 'Aspiring AI Engineer',
    location: 'Ratnagiri, Maharashtra, India',
    graduationYear: 2027,
    degreeShort: 'B.E. CSE (AI & ML)',
    college: 'Finolex Academy of Management & Technology',
    focusShort: 'Agentic AI, LLM Workflows & Full-Stack Systems',
    tagline:
      'B.E. Computer Science (AI & ML) student graduating in 2027, building reliable Generative AI applications, multi-agent workflows, and full-stack intelligent tools.',
    resumePath: 'assets/resume/Sanika_Parab_Resume.pdf',
    resumeDownloadName: 'Sanika_Parab_Resume.pdf',
    email: 'leeshaparab1922@gmail.com',
    linkedin: 'https://www.linkedin.com/in/parab-sanika/',
    github: 'https://github.com/leeshaparab1922-crypto',
  },

  about: {
    paragraphs: [
      "I'm Sanika Parab, a Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning at Finolex Academy of Management & Technology, graduating in 2027.",
      'I focus on solving real-world problems with practical AI rather than building software in isolation. My hands-on work spans multi-agent CrewAI Flows, stateful LangGraph pipelines, FastAPI backends, React/TypeScript interfaces, Supabase-backed apps, and workflow automation using n8n and Relay.',
      'Across projects, I emphasize structured LLM outputs, guardrails, deterministic business logic, typed state, asynchronous processing, and testable system design. I integrate LLM platforms including Google Gemini, Groq, OpenAI, and Anthropic Claude.',
      "I'm actively seeking AI/ML internships, entry-level AI Engineer roles, and opportunities to collaborate on dependable, human-centered AI products.",
    ],
    facts: [
      { label: 'Target Role', value: 'Aspiring AI Engineer' },
      { label: 'Education', value: 'B.E. CSE (AI & ML), 2023–2027' },
      { label: 'Focus Areas', value: 'Agentic AI, RAG & Full-Stack' },
      { label: 'Location', value: 'Ratnagiri, Maharashtra, India' },
    ],
    highlight: {
      kicker: 'Achievement · IDEATHON 2026',
      title: '3rd Place — IDEATHON 2026',
      subtitle:
        '"Where Innovation Meets Intelligence" — arranged by Finolex Academy of Management & Technology, Ratnagiri.',
    },
  },

  skills: [
    {
      group: 'Languages',
      items: ['Python', 'TypeScript', 'Java', 'SQL', 'HTML', 'CSS'],
    },
    {
      group: 'Generative AI & Agentic Systems',
      items: [
        'CrewAI',
        'LangGraph',
        'LangChain',
        'Prompt Engineering',
        'Structured LLM Outputs',
        'Guardrails',
        'StateGraph Orchestration',
        'State Management',
        'AI Workflow Automation',
        'FAISS',
        'Sentence Transformers',
      ],
    },
    {
      group: 'Backend & APIs',
      items: [
        'FastAPI',
        'REST APIs',
        'Pydantic',
        'Asynchronous Workflows',
        'Background Job Processing',
        'SQLAlchemy',
        'Alembic',
        'pypdf',
      ],
    },
    {
      group: 'Frontend & Visualization',
      items: ['React', 'Vite', 'Tailwind CSS', 'TanStack Query', 'Recharts', 'Streamlit'],
    },
    {
      group: 'Data, Cloud & Automation',
      items: ['PostgreSQL', 'Supabase', 'Redis', 'AWS Fundamentals', 'n8n', 'Relay'],
    },
    {
      group: 'LLMs, Testing & Dev Tools',
      items: [
        'Google Gemini API',
        'Groq API',
        'OpenAI API',
        'Claude API',
        'GitHub',
        'uv',
        'Pytest',
        'Playwright',
        'Selenium',
      ],
    },
  ],

  projectCategories: ['All', 'Agentic Workflows', 'Full-Stack AI', 'RAG & Automation'],

  projects: [
    {
      id: 'study-copilot',
      index: '01',
      category: 'Agentic Workflows',
      title: 'Study Copilot',
      scope: 'Solo Build',
      problemSolved:
        'Students receive syllabi in messy, inconsistent formats and struggle to translate them into conflict-free daily study schedules, targeted quizzes, and timely progress checks.',
      myContribution:
        'Built an end-to-end adaptive study planner combining a CrewAI Flow of 6 specialized crews (SyllabusAnalystCrew, SyllabusExtractorCrew, AcademicPlannerCrew, PlanGeneratorCrew, AssessmentDesignerCrew, and PlanOptimizerCrew) with function-based guardrails, deterministic Python logic for day/hour budgeting, grading, and inactivity checks, a FastAPI async background job-polling API, and a React/TypeScript frontend.',
      tech: ['Python', 'CrewAI', 'FastAPI', 'Pydantic', 'React', 'TypeScript', 'Vite', 'Tailwind CSS', 'TanStack Query'],
      githubUrl: 'https://github.com/leeshaparab1922-crypto/study-copilot',
    },
    {
      id: 'expenses-management',
      index: '02',
      category: 'Full-Stack AI',
      title: 'Personal Expense Tracker',
      scope: 'Solo Build',
      problemSolved:
        'Manual expense logging through multi-field forms creates friction and discourages consistent personal budget tracking.',
      myContribution:
        'Built a full-stack finance app featuring natural-language expense parsing via Google Gemini into validated JSON categories, a dashboard with interactive Recharts visualizations, full transaction CRUD, monthly budget tracking, and Supabase authentication and persistence.',
      tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'Recharts', 'Google Gemini API', 'Playwright'],
      githubUrl: 'https://github.com/leeshaparab1922-crypto/expenses-management',
    },
    {
      id: 'sequential-resume-pipeline',
      index: '03',
      category: 'Agentic Workflows',
      title: 'Sequential Resume Pipeline',
      scope: 'Solo Build',
      problemSolved:
        'Tailoring resumes and cover letters to each job description manually is slow and prone to keyword gaps or inconsistent formatting.',
      myContribution:
        'Engineered a deterministic 5-node sequential LangGraph StateGraph (parse, gap_analysis, tailor, cover_letter, validate) using Groq llama-3.3-70b-versatile and Pydantic structured outputs to parse .txt/.pdf files, score skill matches, rewrite bullets without fabricating experience, draft a cover letter, and export a JSON validation report.',
      tech: ['Python', 'LangGraph', 'Groq API', 'Pydantic', 'pypdf', 'uv'],
      githubUrl: 'https://github.com/leeshaparab1922-crypto/sequential-resume-pipeline',
    },
    {
      id: 'recipe-parallel-graph',
      index: '04',
      category: 'Agentic Workflows',
      title: 'Recipe Parallel Graph',
      scope: 'Solo Build',
      problemSolved:
        'Home cooks have to manually evaluate prep time, grocery cost, nutrition, and required equipment separately before committing to a recipe.',
      myContribution:
        'Designed a parallel fan-out/fan-in LangGraph pipeline that processes one raw recipe across four independent concurrent branches (Timing, Cost, Nutrition, and Equipment & Skill) and merges the typed branch outputs into a single decision-ready recipe profile.',
      tech: ['Python', 'LangGraph', 'Groq API', 'Pydantic', 'pypdf', 'uv'],
      githubUrl: 'https://github.com/leeshaparab1922-crypto/recipe-parallel-graph',
    },
    {
      id: 'nested-pipeline',
      index: '05',
      category: 'RAG & Automation',
      title: 'Nested Conditional Home Assistant',
      scope: 'Solo Build',
      problemSolved:
        'Flat intent routers often retrieve the wrong manual or apply an inappropriate tone when homeowners ask specific appliance or insurance claim questions.',
      myContribution:
        'Implemented a two-level nested conditional router in LangGraph (general category, then appliance or insurance subtype) paired with FAISS vector retrieval and Sentence Transformers over indexed manuals and policy PDFs, tone adjustment for active claims, a CLI entrypoint, and a Streamlit chat UI.',
      tech: ['Python', 'LangGraph', 'LangChain', 'FAISS', 'Sentence Transformers', 'Groq API', 'Streamlit', 'pypdf'],
      githubUrl: 'https://github.com/leeshaparab1922-crypto/nested-pipeline',
    },
    {
      id: 'flow-creator',
      index: '06',
      category: 'RAG & Automation',
      title: 'Guide Creator Flow',
      scope: 'Solo Build',
      problemSolved:
        'Learning from scattered YouTube videos, documentation pages, arXiv papers, and local PDFs makes it hard to build a clear, grounded study guide.',
      myContribution:
        'Built a CrewAI Flow that ingests mixed learning sources, activates only the required extraction agents, evaluates research quality to trigger enrichment when gaps exist, generates a beginner-friendly Markdown guide, and provides a student chatbot that answers strictly from the generated guide and source material.',
      tech: ['Python', 'CrewAI', 'OpenAI API', 'Selenium', 'Markdown', 'uv'],
      githubUrl: 'https://github.com/leeshaparab1922-crypto/flow_creator',
    },
  ],

  experience: [
    {
      period: 'Jun 2026 – Jul 2026',
      role: 'Generative AI & Agentic Systems Engineering Intern',
      organization: 'Lenovo LEAP NextGen Scholar Program | AICTE | BharatCares',
      details: [
        'Completed a 6-week industry internship focused on Generative AI and Agentic Systems Engineering.',
        'Designed AI workflow automations using n8n and Relay.',
        'Developed an AI-powered Career Guider application using Generative AI.',
        'Applied prompt engineering, AI orchestration, and automation techniques to practical problem statements.',
        'Participated in mentor-led masterclasses, project-based learning, and project showcase.',
      ],
    },
    {
      period: 'Jun 2025 – Aug 2025',
      role: 'Artificial Intelligence Intern',
      organization: 'AGRATAS EDUTECH',
      details: [
        'Implemented AI concepts and practical solutions while collaborating on real-world tasks.',
      ],
    },
  ],

  education: [
    {
      period: 'Jun 2023 – Jun 2027',
      degree: 'B.E. Computer Science Engineering (AI & ML)',
      institution: 'Finolex Academy of Management & Technology',
      location: 'Ratnagiri, Maharashtra',
    },
    {
      period: 'Jun 2021 – Mar 2023',
      degree: 'HSC (Science)',
      institution: 'N. A. D. Topiwala Junior College',
      location: 'Malvan, Maharashtra',
    },
    {
      period: 'Jun 2019 – Mar 2021',
      degree: 'SSC',
      institution: 'Jay Ganesh English Medium School',
      location: 'Malvan, Maharashtra',
    },
  ],

  achievements: [
    {
      badge: '3rd Place',
      title: 'IDEATHON 2026 — "Where Innovation Meets Intelligence"',
      description:
        'Secured 3rd position in IDEATHON 2026, arranged by our college — Department of Computer Science & Engineering (AI & ML) in collaboration with the Institution\'s Innovation Council (IIC), Finolex Academy of Management & Technology, Ratnagiri.',
    },
  ],

  certifications: [
    {
      title: 'Generative AI & Agentic Systems Engineering',
      issuer: 'Lenovo LEAP NextGen Scholar Program',
      meta: 'Program Certificate',
    },
    {
      title: 'Industrial Training Certificate in Artificial Intelligence',
      issuer: 'Agratas EduTech',
      meta: 'Issued Aug 2025',
    },
    {
      title: 'Artificial Intelligence Internship Certificate',
      issuer: 'Agratas EduTech',
      meta: 'Issued Jun 2025',
    },
    {
      title: 'AI for Business Professionals',
      issuer: 'HP LIFE',
      meta: 'Certificate',
    },
    {
      title: 'AWS Cloud Practitioner Essentials',
      issuer: 'Cloud Fundamentals',
      meta: 'Certificate',
    },
    {
      title: 'Introduction to CISSP Security Assessment and Testing',
      issuer: 'Security Fundamentals',
      meta: 'Certificate',
    },
    {
      title: 'Getting Started with Machine Learning Algorithms',
      issuer: 'Machine Learning',
      meta: 'Certificate',
    },
    {
      title: 'Introduction to Applied Data Science with Python',
      issuer: 'Data Science',
      meta: 'Certificate',
    },
  ],

  chatbot: {
    greeting:
      "Hi! I'm Sanika's portfolio assistant. Ask me about her projects, skills, internships, education, or certifications.",
    suggestedQuestions: [
      'What are Sanika’s top AI projects?',
      'Which frameworks and tools does she use?',
      'Tell me about her internships.',
      'How can I contact Sanika?',
    ],
    maxMessageLength: 500,
    maxHistoryMessages: 8,
  },
};
