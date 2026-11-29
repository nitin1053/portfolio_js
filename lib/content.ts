export const profile = {
  name: "Nitin Jha",
  role: "Full-stack Software Engineer",
  location: "Pune, Maharashtra",
  phone: "+91 9158269108",
  email: "nitinjha1053@gmail.com",
  social: {
    linkedin: "https://www.linkedin.com/in/nitin-jha-076b73229/",
    github: "https://github.com/nitin1053",
  },
  summary:
    "Full-stack software engineer with 1.5+ years of expertise in Java, Python, and JavaScript ecosystems. Proven track record in building scalable enterprise applications with AI integration, microservices architecture, and modern frontend technologies.",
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
    title: "Trainee Programmer",
    company: "Bitwise",
    period: "06/2025 — Present",
    location: "Pune, Maharashtra",
    bullets: [
      "Developing enterprise-grade applications using Java and modern technology stack",
      "Collaborating with cross-functional teams to deliver scalable software solutions",
      "Participating in code reviews and implementing best practices for code quality",
      "Contributing to architectural decisions and technical documentation",
    ],
  },
  {
    title: "Software Development Intern",
    company: "LiSYS Infocraft LLP",
    period: "05/2024 — 07/2024",
    location: "Pune, Maharashtra",
    bullets: [
      "Spearheaded microservice architecture with Spring Boot, accelerating system response time by 35%",
      "Crafted responsive UI/UX interfaces using React, elevating user engagement metrics by 28%",
      "Launched automated monitoring protocols for client portals, minimizing system downtime by 40%",
      "Delivered enterprise solutions for 5+ B2B/B2C clients, attaining 95% satisfaction ratings",
    ],
  },
  {
    title: "Backend Development Engineer Intern",
    company: "Coincrowd",
    period: "03/2023 — 08/2023",
    location: "Dubai, UAE",
    bullets: [
      "Designed Django microservices using test-driven methodology, enhancing data processing by 30%",
      "Constructed 15+ RESTful API endpoints with PostgreSQL for business intelligence applications",
      "Formulated Crypto Analytics platform utilizing predictive models, boosting traffic by 40%",
      "Programmed interactive visualization dashboards that strengthened user retention by 25%",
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
    name: "AI-powered real estate CRM system",
    stack: "Spring Boot · React · PostgreSQL · OpenAI",
    period: "01/2025",
    description: [
      "Architected full-stack CRM with AI-powered property analysis, lead scoring, and market insights",
      "Implemented JWT authentication with role-based access (Admin, Manager, Customer)",
      "Integrated OpenAI API for valuations, trends, and intelligent lead scoring",
      "Built REST API with 20+ endpoints and responsive React TypeScript UI with analytics",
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
    name: "E-commerce platform",
    stack: "Next.js · TypeScript · Sanity CMS",
    period: "11/2023",
    description: [
      "Delivered a performant storefront with ~95% Lighthouse performance",
      "Reduced production issues by ~40% through TypeScript and interface-driven design",
      "Set up headless CMS for fast catalog updates and deployed production builds on Vercel",
    ],
    links: [
      {
        label: "Live demo",
        href: "https://kon-kon-e-commerce.vercel.app/",
      },
    ],
  },
  {
    name: "AI code reviewer",
    stack: "Llama · Spring Boot · React · Java",
    period: "2024",
    description: [
      "LLM-powered review flow for code quality suggestions and explanations",
      "Spring Boot backend orchestrating inference and integrations",
      "React frontend for uploads, sessions, and review results",
    ],
    links: [
      { label: "Live demo", href: "https://reviewly-9zt0.onrender.com/" },
      { label: "GitHub", href: "https://github.com/nitin1053/Code-reviewer" },
    ],
  },
  {
    name: "Supply chain accelerator (final year project)",
    stack:
      "Spring Boot · FastAPI · Next.js · React · Flask · ensemble ML · Docker",
    period: "2024 — 2025",
    description: [
      "AI / ML-driven platform for demand forecasting and inventory decisions aimed at packed goods and SME supply chains",
      "Compared ensemble models (Random Forest, Gradient Boosting, AdaBoost, ARIMA/SARIMA, LSTM) with strong general-model fit; exposed predictions via REST APIs",
      "Full-stack path: Next.js + React UI, Spring Boot middleware, FastAPI-packaged models; co-authored IJRASET publication on the approach",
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
];

export const skillGroups: { title: string; items: string[] }[] = [
  {
    title: "Programming",
    items: ["Java", "Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    title: "Technologies",
    items: [
      "Spring Boot",
      "Django",
      "React.js",
      "Node.js",
      "Next.js",
      "Express.js",
    ],
  },
  {
    title: "Data storage",
    items: ["MongoDB", "MySQL", "PostgreSQL", "Firebase"],
  },
  {
    title: "Infrastructure",
    items: ["Docker", "Linux/Unix", "CI/CD", "Jenkins", "Git"],
  },
  {
    title: "Methodologies",
    items: [
      "Microservices",
      "RESTful APIs",
      "Agile",
      "AI integration",
      "Data structures & algorithms",
    ],
  },
];

export type AchievementEntry = {
  text: string;
  link?: { href: string; label: string };
};

export const achievements: AchievementEntry[] = [
  { text: "Secured top 15 in NMIMS Mumbai Hackathon (2022) among 200+ teams" },
  {
    text: "300+ problems solved on LeetCode with ongoing practice on CodeChef and competitive programming (2021 — present)",
    link: {
      href: "https://leetcode.com/u/nitinjha1053/",
      label: "LeetCode profile",
    },
  },
  { text: "50+ open-source contributions with solid acceptance rate (2022 — present)" },
  { text: "Led technical teams for IoT and smart-home projects (2022 — 2024)" },
];

export const certifications = [
  "Introduction to Internet of Things, Cloud Computing — NPTEL (2024)",
  "Object Oriented Programming in Java — Udemy (2023)",
  "Introduction to Programming Using Java — Coursera (2022)",
  "Advanced Spring Boot — Udemy (2025)",
  "GenAI — Udemy (2025)",
];
