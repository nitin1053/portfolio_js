export const profile = {
  name: "Nitin Jha",
  role: "Full-Stack Software Engineer",
  location: "Pune, Maharashtra",
  phone: "+91 9158269108",
  email: "nitinjha1053@gmail.com",
  social: {
    linkedin: "https://www.linkedin.com/in/nitin-jha-076b73229/",
    github: "https://github.com/nitin1053",
  },
  summary:
    "Full-stack software engineer with 2+ years of experience designing and deploying scalable enterprise applications. Skilled in Java, Spring Boot, Python, Django, React, Next.js, TypeScript, PostgreSQL, microservices, and AI/ML integration, with measurable impact across API performance, reliability, and client satisfaction.",
  heroImageAlt: "Nitin Jha — portrait",
};

export type Profile = typeof profile;

export type ExperienceEntry = {
  title: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
};

export const experience: ExperienceEntry[] = [
  {
    title: "Full-Stack Software Engineer",
    company: "Bitwise Solutions",
    period: "06/2025 — Present",
    location: "Pune, Maharashtra",
    bullets: [
      "Develop enterprise applications for Global Payments Inc. on BaseCRM using Java, Spring Boot, Hibernate, JPA, React, and PostgreSQL",
      "Engineer XML-based SOAP services and REST APIs integrating with 3-5 legacy payment systems and third-party financial providers",
      "Build REST endpoints and backend microservices, achieving 70-80% unit test coverage with JUnit and peer reviews",
      "Collaborate with a 15+ person Agile team on sprint planning, code reviews, and Swagger/OpenAPI technical documentation",
      "Contribute to microservices architecture and system design decisions to improve BaseCRM maintainability and scalability",
    ],
  },
  {
    title: "Software Development Intern",
    company: "LiSYS Technocraft LLP",
    period: "05/2024 — 07/2024",
    location: "Pune, Maharashtra",
    bullets: [
      "Established a Spring Boot microservices architecture, reducing API response time by 35%",
      "Launched responsive React frontends integrated with REST APIs, increasing user engagement by 28%",
      "Automated CI/CD monitoring pipelines using Jenkins and Docker, reducing system downtime by 40%",
      "Delivered full-stack solutions for 5+ B2B and B2C clients, achieving 95% client satisfaction",
    ],
  },
  {
    title: "Backend Developer Intern",
    company: "Coincrowd",
    period: "03/2023 — 08/2023",
    location: "Dubai, UAE (Remote)",
    bullets: [
      "Built Django REST Framework microservices with test-driven development and PostgreSQL, improving data processing efficiency by 30%",
      "Developed 15+ REST API endpoints for business intelligence and analytics with optimized SQL queries and indexing",
      "Created a crypto analytics platform using Random Forest and LSTM models, increasing platform traffic by 40%",
      "Engineered Python and React data visualization dashboards, improving user retention by 25%",
    ],
  },
];

export const education = {
  school: "D Y Patil International University",
  degree: "Bachelor of Technology in Computer Science and Engineering",
  period: "08/2021 — 06/2025",
  honors: "CGPA: 8.88 / 10.0",
};

export type ProjectEntry = {
  name: string;
  stack: string;
  period: string;
  description: string[];
  links?: { label: string; href: string }[];
};

export const projects: ProjectEntry[] = [
  {
    name: "AI-Powered Real Estate CRM System",
    stack:
      "Java · Spring Boot · React · TypeScript · PostgreSQL · OpenAI API · JWT · RBAC",
    period: "01/2025",
    description: [
      "Architected a full-stack CRM with AI property valuation, lead scoring, and market analysis using the OpenAI API",
      "Implemented JWT authentication, Spring Security, and role-based access for Admin, Manager, and Customer roles",
      "Built 20+ REST endpoints for property, customer, and appointment management with PostgreSQL, Hibernate, and Swagger/OpenAPI",
    ],
    links: [
      {
        label: "Live demo",
        href: "https://crm-adv-frontend-nitin1053.onrender.com/dashboard",
      },
      { label: "GitHub", href: "https://github.com/nitin1053/crm_adv" },
    ],
  },
  {
    name: "AI/ML Supply Chain Accelerator",
    stack:
      "Spring Boot · FastAPI · Next.js · React · Flask · Docker · Machine Learning",
    period: "2024 — 2025",
    description: [
      "Built an AI/ML supply chain platform for demand forecasting and inventory management targeting SME and FMCG sectors",
      "Applied Random Forest, Gradient Boosting, ARIMA, SARIMA, and LSTM models for time-series forecasting",
      "Orchestrated a four-service Docker architecture with a Next.js frontend, Spring Boot middleware, FastAPI model serving, and Flask analytics",
      "Co-authored a peer-reviewed paper on ML-driven supply chain optimization, published in IJRASET (2025)",
    ],
    links: [
      {
        label: "Flask analytics API",
        href: "https://github.com/nitin1053/Flask_ML_integration",
      },
      {
        label: "Backend ML",
        href: "https://github.com/nitin1053/supply-chain-backend_ml_part",
      },
      {
        label: "Research paper",
        href: "https://www.ijraset.com/research-paper/supply-chain-accelerator-for-packed-goods",
      },
    ],
  },
  {
    name: "AI Code Reviewer",
    stack: "Java · Spring Boot · React · Llama · Large Language Models",
    period: "10/2025",
    description: [
      "Developed an LLM-powered code review tool for code quality suggestions, bug detection, and explanations",
      "Configured a Spring Boot backend for LLM inference, session management, and structured PostgreSQL review storage",
      "Built a React frontend supporting file uploads, session history, and structured review results",
    ],
    links: [
      { label: "Live demo", href: "https://reviewly-9zt0.onrender.com/" },
      { label: "GitHub", href: "https://github.com/nitin1053/Code-reviewer" },
    ],
  },
  {
    name: "E-Commerce Platform",
    stack: "Next.js · TypeScript · Sanity CMS · React",
    period: "11/2023",
    description: [
      "Shipped a full-stack e-commerce platform using Next.js server-side and static generation, achieving a 95% Google Lighthouse performance score",
      "Reduced production issues by 40% through strict TypeScript typing and interface-driven component development",
      "Integrated Sanity headless CMS for real-time catalog management with optimized GROQ queries",
    ],
    links: [
      {
        label: "Live demo",
        href: "https://kon-kon-e-commerce.vercel.app/",
      },
    ],
  },
];

export const skillGroups: { title: string; items: string[] }[] = [
  {
    title: "Programming Languages",
    items: [
      "Java",
      "Python",
      "JavaScript",
      "TypeScript",
      "SQL",
      "HTML",
      "CSS",
      "XML",
    ],
  },
  {
    title: "Frameworks and Libraries",
    items: [
      "Spring Framework",
      "Spring Boot",
      "Spring Security",
      "Spring MVC",
      "Hibernate",
      "JPA",
      "Django",
      "Django REST Framework",
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "FastAPI",
      "Flask",
    ],
  },
  {
    title: "Web Services and APIs",
    items: [
      "RESTful APIs",
      "SOAP Web Services",
      "XML Web Services",
      "OpenAPI",
      "Swagger",
      "JSON",
      "JWT",
      "OAuth 2.0",
    ],
  },
  {
    title: "Databases",
    items: ["MongoDB", "MySQL", "PostgreSQL", "Firebase"],
  },
  {
    title: "DevOps and Tools",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "Jenkins",
      "CI/CD",
      "Linux",
      "Maven",
      "Gradle",
      "JUnit",
      "Mockito",
      "Postman",
      "IntelliJ IDEA",
    ],
  },
  {
    title: "Architecture and Methodologies",
    items: [
      "Microservices Architecture",
      "REST API Design",
      "RBAC",
      "Agile",
      "Scrum",
      "TDD",
      "OOP",
      "Object-Oriented Design",
      "Design Patterns",
      "SDLC",
    ],
  },
  {
    title: "AI/ML and Cloud",
    items: [
      "Machine Learning",
      "OpenAI API",
      "Large Language Models",
      "Random Forest",
      "LSTM",
      "ARIMA",
      "scikit-learn",
    ],
  },
];

export type AchievementEntry = {
  text: string;
  link?: { href: string; label: string };
};

export const achievements: AchievementEntry[] = [
  {
    text: "Secured a top-15 position in the NMIMS Mumbai Hackathon (2022) among 200+ competing teams",
  },
  {
    text: "Solved 300+ data structures and algorithms problems on LeetCode and CodeChef (2021 — present)",
    link: {
      href: "https://leetcode.com/u/nitinjha1053/",
      label: "LeetCode profile",
    },
  },
  {
    text: "Contributed 50+ open-source improvements across GitHub repositories with a strong acceptance rate (2022 — present)",
  },
  {
    text: "Co-authored a peer-reviewed paper on AI/ML-driven supply chain optimization, published in IJRASET (2025)",
  },
  {
    text: "Led technical teams for IoT systems and smart-home automation projects (2022 — 2024)",
  },
];

export const certifications = [
  "Advanced Spring Boot — Udemy (2025)",
  "Generative AI and Large Language Models — Udemy (2025)",
  "Introduction to Internet of Things and Cloud Computing — NPTEL (2024)",
  "Object-Oriented Programming in Java — Udemy (2023)",
  "Introduction to Programming Using Java — Coursera (2022)",
];

export const publications = [
  {
    title: "AI/ML-Driven Supply Chain Optimization for SMEs",
    venue:
      "International Journal for Research in Applied Science and Engineering Technology (IJRASET)",
    year: "2025",
    href: "https://www.ijraset.com/research-paper/supply-chain-accelerator-for-packed-goods",
  },
];
