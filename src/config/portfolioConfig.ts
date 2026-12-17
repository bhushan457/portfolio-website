import type { PortfolioConfig } from '../types/portfolio';

/**
 * CENTRALIZED PORTFOLIO CONFIGURATION
 * -------------------------------------------------------------------------
 * Populated directly from Bhushan Dilip Sonawane's resume.
 * Only projects, education, skills, and certifications from the resume are shown.
 */
export const portfolioConfig: PortfolioConfig = {
  personal: {
    name: 'Bhushan Dilip Sonawane',
    initials: 'BS',
    headline: 'Software Engineer & Generative AI Developer',
    subheadline:
      'M.Tech Computer Engineering (Software Engineering) student at VJTI Mumbai and B.E. Computer Engineering graduate (2025). Building full-stack MERN applications, multi-agent LangGraph systems, local RAG pipelines, and Power BI analytics.',
    badgeText: 'M.Tech Software Engineering @ VJTI Mumbai',
    targetRoles: [
      'Software Developer',
      'Full Stack Developer',
      'Python Developer',
      'AI Engineer',
      'Generative AI Engineer',
    ],
    aboutParagraphs: [
      'I am Bhushan Dilip Sonawane, pursuing an M.Tech in Computer Engineering (Software Engineering) at Veermata Jijabai Technological Institute (VJTI), Mumbai (2025 – 2027), after completing my Bachelor of Computer Engineering from Sandip Institute of Technology and Research Centre, Nashik (2021 – 2025).',
      'My technical work combines full-stack web development (React.js, Node.js, Express.js, MongoDB, PostgreSQL, MySQL, Firebase) with Generative AI engineering—building multi-agent workflows with LangGraph, LangChain, Groq, and Model Context Protocol (MCP), as well as local Retrieval-Augmented Generation (RAG) assistants using FAISS, Nomic Embed, Qwen 2.5, and Ollama.',
      'I also work across Python data analysis and visualization tools including Pandas, NumPy, PyTorch, Matplotlib, Seaborn, Streamlit, and Power BI, alongside Git, Docker, and Vercel.',
    ],
    focusAreas: [
      {
        title: 'Multi-Agent & RAG AI Systems',
        description:
          'Building stateful multi-agent applications with LangGraph, MCP, Groq, and PostgreSQL checkpointing, alongside local FAISS + Ollama RAG assistants.',
      },
      {
        title: 'Full-Stack Web Engineering',
        description:
          'Developing responsive React.js, Node.js, Express.js, and MongoDB applications with role-based authentication, job workflows, and e-commerce administration.',
      },
      {
        title: 'Data Analysis & BI Visualization',
        description:
          'Creating Power BI dashboards and applying Python AI/ML libraries (Pandas, NumPy, PyTorch, Matplotlib, Seaborn) for data exploration.',
      },
    ],
  },

  socials: {
    // GitHub profile URL
    githubUrl: 'https://github.com/bhushan457',
    // Paste your exact LinkedIn profile URL when ready (hidden automatically while empty)
    linkedinUrl: '',
    email: 'bhushansonawane259@gmail.com',
    secondaryEmail: 'bdsonawane_m25@ce.vjti.ac.in',
    phone: '+91-8767964693',
    location: 'Mumbai, Maharashtra, India',
  },

  heroHighlights: [
    {
      label: 'Current Degree',
      value: 'M.Tech Computer Eng. (SE)',
      detail: 'VJTI Mumbai • 2025 – 2027 • CGPA: 7.23',
    },
    {
      label: 'Undergraduate',
      value: 'B.E. Computer Engineering',
      detail: 'SITRC Nashik • 2021 – 2025 • CGPA: 7.68',
    },
    {
      label: 'Core Focus',
      value: 'Full-Stack & GenAI',
      detail: 'Python • React.js • LangGraph • RAG',
    },
    {
      label: 'Resume Showcase',
      value: '5 Personal Projects',
      detail: 'Multi-Agent AI, RAG, MERN & Power BI',
    },
  ],

  skillCategories: [
    {
      id: 'languages',
      title: 'Programming Languages',
      subtitle: 'Core languages for software engineering and web development',
      accent: 'cyan',
      skills: ['Python', 'SQL', 'JavaScript', 'Java', 'HTML', 'CSS'],
    },
    {
      id: 'frameworks',
      title: 'Frameworks & Libraries',
      subtitle: 'Web application frameworks and agent orchestration',
      accent: 'violet',
      skills: ['React.js', 'Node.js', 'Bootstrap', 'Vite', 'LangGraph', 'LangChain'],
    },
    {
      id: 'technologies',
      title: 'AI & Core Technologies',
      subtitle: 'Generative AI, agentic workflows, and retrieval architectures',
      accent: 'cyan',
      skills: [
        'Machine Learning',
        'Generative AI',
        'Retrieval-Augmented Generation (RAG)',
        'Large Language Models (LLMs)',
        'Vector Databases',
        'Semantic Search',
        'AI Agents',
        'Multi-Agent Systems',
        'MCP (Model Context Protocol)',
        'Prompt Engineering',
        'Data Analysis',
      ],
    },
    {
      id: 'aiml-libraries',
      title: 'AI / ML Libraries',
      subtitle: 'Scientific computing, deep learning, and visualization',
      accent: 'violet',
      skills: ['Pandas', 'NumPy', 'Matplotlib', 'PyTorch', 'Seaborn'],
    },
    {
      id: 'databases',
      title: 'Databases',
      subtitle: 'Relational and NoSQL data management',
      accent: 'cyan',
      skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase'],
    },
    {
      id: 'tools-platforms',
      title: 'Tools & Platforms',
      subtitle: 'Version control, containers, BI, UI design, and deployment',
      accent: 'violet',
      skills: [
        'Git',
        'GitHub',
        'Figma',
        'Streamlit',
        'DevOps',
        'Power BI',
        'Vercel',
        'Docker',
        'Visual Studio Code',
      ],
    },
    {
      id: 'concepts',
      title: 'Computer Science Concepts',
      subtitle: 'Foundational engineering principles',
      accent: 'cyan',
      skills: [
        'Database Management Systems',
        'Operating Systems',
        'Computer Networks',
        'Object-Oriented Programming',
        'API Integration',
        'Data Structures and Algorithms',
      ],
    },
  ],

  projects: [
    {
      id: 'multi-agent-travel-planner',
      title: 'Multi-Agent Travel Planning System using LangGraph & MCP',
      tagline: 'Multi-agent flight, weather, web search & itinerary orchestration',
      category: 'AI & GenAI',
      featured: true,
      status: 'GenAI & Multi-Agent System',
      techStack: [
        'Python',
        'LangGraph',
        'LangChain',
        'Groq',
        'MCP',
        'PostgreSQL',
        'Tavily',
        'AviationStack',
        'OpenWeatherMap',
        'Streamlit',
      ],
      summary:
        'A multi-agent AI application built using LangGraph, LangChain, and Groq to coordinate flight search, destination research, weather analysis, and personalized itinerary generation.',
      problem:
        'Coordinating multi-source travel planning requires consistent state across flight schedules, live destination research, weather forecasts, and user budget constraints.',
      architecture:
        'Integrates MCP-based tools and external APIs (AviationStack for flights, OpenWeatherMap for weather, Tavily for web search) with PostgreSQL-backed checkpointing for persistent conversation state and an interactive Streamlit interface.',
      highlights: [
        'Developed a multi-agent AI application using LangGraph, LangChain, and Groq to coordinate flight search, destination research, weather analysis, and personalized itinerary generation.',
        'Integrated MCP-based tools and external APIs for flight and weather information, and implemented Tavily web search with PostgreSQL-backed checkpointing for persistent conversation state.',
        'Built an interactive Streamlit interface to generate travel plans based on user preferences, budget, flights, and sightseeing requirements.',
      ],
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'ai-resume-assistant',
      title: 'AI Resume Assistant using Retrieval-Augmented Generation (RAG)',
      tagline: 'Local RAG querying with FAISS, Nomic Embed, Qwen 2.5 & Ollama',
      category: 'AI & GenAI',
      featured: true,
      status: 'Local RAG Application',
      techStack: [
        'Python',
        'LangChain',
        'FAISS',
        'Ollama',
        'Qwen 2.5',
        'Nomic Embed',
        'Streamlit',
      ],
      summary:
        'A local AI-powered resume assistant built with Python, LangChain, and RAG to answer resume-specific questions using retrieved document content while keeping inference local through Ollama.',
      problem:
        'Extracting targeted information from resume documents interactively while keeping document indexing and LLM inference completely local and grounded.',
      architecture:
        'Generates semantic embeddings with Nomic Embed, indexes resume chunks in a FAISS vector store for similarity retrieval, synthesizes context-grounded answers with Qwen 2.5 via Ollama, and exposes querying through a Streamlit UI.',
      highlights: [
        'Developed a local AI-powered resume assistant using Python, LangChain, and RAG to answer resume-specific questions using retrieved document content.',
        'Implemented semantic search with Nomic Embed embeddings and FAISS vector indexing to retrieve relevant resume information and provide context-grounded responses using Qwen 2.5.',
        'Built a Streamlit interface for interactive querying, enabling users to extract and explore relevant information from resume documents while keeping inference local through Ollama.',
      ],
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'hirehub',
      title: 'Full-Stack Job Portal Web Application – HireHub',
      tagline: 'MERN job discovery, authentication & role-based recruitment workflows',
      category: 'Full Stack',
      status: 'Full-Stack MERN App',
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
      summary:
        'A full-stack job portal enabling users to browse job listings, search for relevant opportunities, and apply for jobs through an interactive web interface.',
      problem:
        'Providing both job seekers and recruiters with dedicated, role-appropriate tools for job search, applications, and profile management in one application.',
      architecture:
        'Full-stack React.js, Node.js, Express.js, and MongoDB architecture implementing authentication and role-based workflows for job seekers and recruiters.',
      highlights: [
        'Developed a full-stack job portal enabling users to browse job listings, search for relevant opportunities, and apply for jobs through an interactive web interface.',
        'Implemented authentication and role-based functionality for job seekers and recruiters, including profile management and job-related workflows.',
      ],
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'shopsphere',
      title: 'Full-Stack E-Commerce Web Application – ShopSphere',
      tagline: 'Responsive storefront, cart workflow & admin order management',
      category: 'Full Stack',
      status: 'Full-Stack E-Commerce App',
      techStack: ['Full Stack', 'Web Application', 'Authentication', 'Admin Interface'],
      summary:
        'A responsive e-commerce application featuring product listings, shopping cart functionality, user authentication, and an administrative interface for product and order management.',
      problem:
        'Connecting a smooth customer shopping and cart workflow with administrative product inventory and customer order handling.',
      architecture:
        'Integrates responsive front-end storefront and cart components with back-end authentication, product management, and order handling functionality.',
      highlights: [
        'Built a responsive e-commerce application featuring product listings, shopping cart functionality, and user authentication to support the online shopping workflow.',
        'Developed an administrative interface for product management and customer order handling, integrating front-end components with back-end application functionality.',
      ],
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'ecommerce-sales-dashboard',
      title: 'Ecommerce Sales Dashboard – Power BI',
      tagline: 'Interactive Power BI sales trends and customer behavior insights',
      category: 'Data & Analytics',
      status: 'Business Intelligence Dashboard',
      techStack: ['Power BI', 'Data Visualization'],
      summary:
        'An interactive Power BI dashboard built to analyze e-commerce sales trends and customer behavior through visual reports and charts.',
      problem:
        'Consolidating sales performance and customer behavior signals into an interactive reporting view for business decision-making.',
      architecture:
        'Interactive Power BI reporting model combining visual charts and consolidated sales/customer insights to support data exploration.',
      highlights: [
        'Developed an interactive Power BI dashboard to analyze e-commerce sales trends and customer behavior through visual reports and charts.',
        'Presented sales and customer insights in a consolidated dashboard to support data exploration and business decision-making.',
      ],
      githubUrl: '',
      liveUrl: '',
    },
  ],

  education: [
    {
      id: 'vjti-mtech',
      degree: 'M.Tech Computer Engineering (Software Engineering)',
      institution: 'Veermata Jijabai Technological Institute (VJTI)',
      location: 'Mumbai, Maharashtra',
      period: '2025 – 2027',
      status: 'Pursuing',
      grade: 'CGPA: 7.23',
      highlights: [
        'Graduate specialization in Computer Engineering (Software Engineering) at VJTI Mumbai.',
      ],
    },
    {
      id: 'sitrc-be',
      degree: 'Bachelor of Computer Engineering',
      institution: 'Sandip Institute of Technology and Research Centre',
      location: 'Nashik, Maharashtra',
      period: '2021 – 2025',
      status: 'Completed',
      grade: 'CGPA: 7.68',
      highlights: [
        'Completed undergraduate engineering studies in Computer Engineering with focus on DBMS, OS, Computer Networks, OOP, and DSA.',
      ],
    },
  ],

  experience: [],

  research: [],

  certifications: [
    {
      id: 'react-knowledgegate',
      title: 'Certificate of Completion in React.js',
      issuer: 'KnowledgeGate',
    },
    {
      id: 'python-ds-bootcamp',
      title: 'Python & Data Science Essentials Bootcamp',
    },
  ],

  resume: {
    pdfPath: 'resume/Bhushan_Sonawane_Resume.pdf',
    fileName: 'Bhushan_Sonawane_Resume.pdf',
    isTemplatePlaceholder: false,
    lastUpdatedNote:
      'Synced with Bhushan Dilip Sonawane resume (VJTI M.Tech Software Engineering).',
  },

  contact: {
    // Optional: get a free key at https://web3forms.com to enable direct form submissions without a backend.
    web3FormsAccessKey: '',
    availabilityNote:
      'Open to Software Developer, Full Stack Developer, Python Developer, AI Engineer & Generative AI opportunities.',
    responseTimeNote: 'Typically responds within 24–48 hours.',
  },
};
