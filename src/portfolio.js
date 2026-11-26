/* =========================================================================
   DEVELOPERFOLIO CONFIGURATION - LEVIN JOESHWA
   Personal Portfolio Configuration powering all sections and links.
   ========================================================================= */

export const splashScreen = {
  enabled: true,
  duration: 1550, // milliseconds
  text: "LJ",
  subText: ""
};

export const illustration = {
  animated: true
};

export const greeting = {
  username: "Levin Joeshwa",
  name: "Levin Joeshwa",
  title: "Hi, I'm Levin Joeshwa.",
  heroHeadline: "I Build Digital Products That Solve Real Problems.",
  role: "Full Stack Developer focused on building modern web applications, scalable backend systems, and AI-powered solutions.",
  subTitle:
    "Full Stack Developer focused on building modern web applications, scalable backend systems, and AI-powered solutions.",
  resumeLink: "/resume",
  displayGreeting: true
};

export const socialMediaLinks = {
  github: "https://github.com/Joes005",
  linkedin: "https://linkedin.com",
  gmail: "levinjoeshwa.dev@gmail.com",
  whatsapp: "https://wa.me/918838415403",
  gitlab: "",
  twitter: "https://twitter.com",
  medium: "",
  display: true
};

export const skillsSection = {
  title: "Skills & Technologies",
  subTitle: "CORE TECHNICAL CAPABILITIES & DEVELOPMENT TOOLS",
  skills: [
    "⚡ Develop highly responsive, accessible web applications using React, HTML5, CSS3, JavaScript, and Tailwind CSS",
    "⚡ Architect resilient backends & RESTful APIs using Java & Spring Boot, Python & FastAPI, Node.js, and PHP & Laravel",
    "⚡ Design normalized relational schemas and data integrity layers with MySQL, SQL, and MongoDB",
    "⚡ Implement Machine Learning pipelines and data workflows using Python, NumPy, Pandas, Matplotlib, and AI API Integrations",
    "⚡ Streamline development with Git, GitHub, VS Code, Postman, Composer, and npm"
  ],

  softwareSkills: [
    // Frontend Development
    { skillName: "HTML5", icon: "Layout", color: "#E34F26", category: "Frontend" },
    { skillName: "CSS3", icon: "Sparkles", color: "#1572B6", category: "Frontend" },
    { skillName: "JavaScript", icon: "Code2", color: "#F7DF1E", category: "Frontend" },
    { skillName: "React", icon: "Atom", color: "#06B6D4", category: "Frontend" },
    { skillName: "Tailwind CSS", icon: "Palette", color: "#38BDF8", category: "Frontend" },
    // Backend Development
    { skillName: "Java", icon: "Coffee", color: "#F97316", category: "Backend" },
    { skillName: "Spring Boot", icon: "Layers", color: "#6DB33F", category: "Backend" },
    { skillName: "Python", icon: "Terminal", color: "#EAB308", category: "Backend" },
    { skillName: "FastAPI", icon: "Zap", color: "#009688", category: "Backend" },
    { skillName: "Node.js", icon: "Server", color: "#22C55E", category: "Backend" },
    { skillName: "PHP", icon: "Boxes", color: "#777BB4", category: "Backend" },
    { skillName: "Laravel", icon: "Boxes", color: "#FF2D20", category: "Backend" },
    { skillName: "REST API", icon: "Code2", color: "#2563EB", category: "Backend" },
    // Database
    { skillName: "MySQL", icon: "Database", color: "#3B82F6", category: "Database" },
    { skillName: "MongoDB", icon: "Layers", color: "#10B981", category: "Database" },
    { skillName: "SQL", icon: "Database", color: "#F59E0B", category: "Database" },
    // AI & Data Science
    { skillName: "NumPy", icon: "Cpu", color: "#4DABCF", category: "AI & Data Science" },
    { skillName: "Pandas", icon: "FileCode", color: "#150458", category: "AI & Data Science" },
    { skillName: "Matplotlib", icon: "Sparkles", color: "#11557C", category: "AI & Data Science" },
    { skillName: "Machine Learning", icon: "Bot", color: "#8B5CF6", category: "AI & Data Science" },
    { skillName: "AI API Integration", icon: "Bot", color: "#EC4899", category: "AI & Data Science" },
    // Tools & Workflow
    { skillName: "Git", icon: "GitBranch", color: "#F05032", category: "Tools" },
    { skillName: "GitHub", icon: "GitBranch", color: "#24292E", category: "Tools" },
    { skillName: "VS Code", icon: "Terminal", color: "#007ACC", category: "Tools" },
    { skillName: "Postman", icon: "Zap", color: "#FF6C37", category: "Tools" },
    { skillName: "Composer", icon: "Boxes", color: "#885630", category: "Tools" },
    { skillName: "npm", icon: "Layers", color: "#CB3837", category: "Tools" }
  ],
  display: true
};

export const techStack = {
  viewSkillBars: true,
  experience: [
    {
      Stack: "Frontend / React / UI-UX",
      progressPercentage: 92,
      color: "from-cyan-500 to-blue-600"
    },
    {
      Stack: "Backend / Microservices / APIs",
      progressPercentage: 88,
      color: "from-emerald-500 to-teal-600"
    },
    {
      Stack: "Database Architecture / MySQL / SQL",
      progressPercentage: 85,
      color: "from-amber-500 to-orange-600"
    },
    {
      Stack: "AI & Machine Learning / Python",
      progressPercentage: 82,
      color: "from-purple-500 to-indigo-600"
    }
  ],
  displayCodersrank: false
};

export const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "B.Tech — Artificial Intelligence & Data Science",
      degree: "B.Tech in Artificial Intelligence and Data Science",
      subHeader: "Bachelor of Technology with Honors in AI & Data Science",
      duration: "2020 — 2024",
      location: "Tamil Nadu, India",
      desc: "Comprehensive academic qualification in Artificial Intelligence, Machine Learning, Data Science, Algorithms & Data Structures, Distributed Systems, Relational Database Engineering, and Software Development.",
      descBullets: [
        "Core coursework in Machine Learning, Deep Learning, Mathematical Foundations & Statistics",
        "Algorithmic problem-solving, Relational Database Normalization, and ACID Systems",
        "Final year capstone engineering project applying Machine Learning algorithms to predictive healthcare datasets"
      ]
    }
  ]
};

export const workExperiences = {
  display: true,
  experience: [
    {
      role: "Full Stack Developer & Independent Creator",
      company: "Freelance & Independent Client Delivery",
      date: "2023 — Present",
      location: "Tamil Nadu, India / Remote",
      badge: "Freelance & Contract",
      desc: "Engineering modern web applications, scalable backend systems, business software, and AI-enabled workflows.",
      descBullets: [
        "Engineered multi-branch Loan Management System with automated amortization and strict ACID transaction boundaries",
        "Architected on-demand Catering Job Platform with real-time shift workflows and automated wage settlements",
        "Built AI Business Copilot ingesting operational metrics to synthesize executive briefs and anomaly reports"
      ],
      tech: ["React 19", "Node.js", "Laravel", "Python", "FastAPI", "MySQL", "Tailwind CSS"]
    },
    {
      role: "Software Development Intern / Project Developer",
      company: "Web & Institutional Applications",
      date: "2022 — 2023",
      location: "Tamil Nadu, India",
      badge: "Internship & Delivery",
      desc: "Delivered production portals including School Management System (Karur Study Centre) and exam engines.",
      descBullets: [
        "Architected role-based student and examination administration portal",
        "Implemented queue-buffered exam submissions to handle concurrent student tests",
        "Integrated attendance tracking and automated report card generation"
      ],
      tech: ["Laravel", "PHP", "MySQL", "JavaScript", "REST APIs", "Tailwind CSS"]
    },
    {
      role: "Undergraduate Engineering & Academic Foundations",
      company: "B.Tech AI & Data Science Projects",
      date: "2020 — 2024",
      location: "Tamil Nadu, India",
      badge: "Academic Foundation",
      desc: "Extensive practical implementation of Machine Learning algorithms, predictive modeling, Java backend systems, and database architectures.",
      descBullets: [
        "Developed Heart Attack Risk Prediction System with clinical feature extraction and ML classifiers",
        "Built Java & Spring Boot enterprise REST services with ACID database normalization",
        "Conducted numerical computing and exploratory data analysis using Python, NumPy, Pandas, and Matplotlib"
      ],
      tech: ["Python", "Machine Learning", "NumPy", "Pandas", "Java", "Spring Boot", "MySQL"]
    }
  ]
};

export const bigProjects = {
  title: "Featured Projects",
  subtitle: "PROVEN PRODUCTION PLATFORMS, BUSINESS SYSTEMS & FINANCIAL ARCHITECTURES",
  projects: [
    {
      id: "loan-management-system",
      projectName: "Loan Management System",
      brandName: "FINVELS / ORANGECRED",
      tagline: "Multi-Branch Credit Processing, Approval Workflows & Repayment Engine",
      projectDesc:
        "Branch-based microfinance loan platform managing borrower onboarding, KYC document vaults, 4-stage approval workflows, and automated weekly repayment schedules.",
      category: "FinTech & Credit Operations",
      status: "Completed",
      color: "#F59E0B",
      tech: ["React 19", "PHP Laravel", "MySQL 8.0 (InnoDB)", "Sanctum Auth", "Tailwind CSS"],
      metrics: [
        { label: "Approval Pipeline", value: "4-Stage" },
        { label: "Integrity", value: "DECIMAL(12,2)" },
        { label: "Schedules", value: "Automated" }
      ],
      footerLink: []
    },
    {
      id: "inventory-management-system",
      projectName: "Inventory Management System",
      brandName: "UNIVERSAL INVENTORY SAAS",
      tagline: "Multi-Tenant Stock Governance, Immutable Movement Ledger & Trade Workflows",
      projectDesc:
        "Universal inventory platform with database-level tenant isolation, single-write-path movement ledger, multi-warehouse transfers, and decoupled trade pipelines.",
      category: "ERP & Supply Chain Governance",
      status: "In Progress",
      color: "#10B981",
      tech: ["React 19", "TypeScript", "Laravel 13", "PostgreSQL 16", "TanStack Query"],
      metrics: [
        { label: "Tenancy", value: "Composite TFKs" },
        { label: "Movement Ledger", value: "Single Path" },
        { label: "Primary Keys", value: "UUIDv7" }
      ],
      footerLink: []
    },
    {
      id: "school-erp",
      projectName: "School ERP",
      brandName: "ACADEMIX / STUDY PORTAL",
      tagline: "Role-Governed Academic Operations, Fee Accounting & Student Lifecycle Platform",
      projectDesc:
        "Comprehensive institutional ERP organizing student admissions, attendance, examination grading, class fee invoicing, and staff payroll across 6 distinct user roles.",
      category: "EdTech & Institutional Operations",
      status: "Completed",
      color: "#3B82F6",
      tech: ["React", "TypeScript", "Laravel REST", "MySQL 8.0 (InnoDB)", "Sanctum"],
      metrics: [
        { label: "Architecture", value: "36 Models" },
        { label: "Access Roles", value: "6 Personas" },
        { label: "History", value: "Year-Isolated" }
      ],
      footerLink: []
    },
    {
      id: "tally-tax",
      projectName: "Tally Tax",
      brandName: "TALLY TAX",
      tagline: "Double-Entry Accounting Engine, GST/TDS Filing & CA Audit Platform",
      projectDesc:
        "Modular accounting hub implementing double-entry balancing invariants, automated invoice posting, GSTR-1/3B filing, GSTR-2B reconciliation, and 315 verified automated tests.",
      category: "FinTech & Statutory Tax Compliance",
      status: "Completed",
      color: "#8B5CF6",
      tech: ["Python 3.12", "FastAPI", "PostgreSQL 16", "SQLAlchemy 2.0", "Pytest"],
      metrics: [
        { label: "Test Suite", value: "315 / 315 Passed" },
        { label: "Invariants", value: "Debits == Credits" },
        { label: "Reconciliation", value: "GSTR-2B Ingest" }
      ],
      footerLink: []
    },
    {
      id: "catering-service-platform",
      projectName: "Catering Service Platform",
      brandName: "PLATED / CATERFLOW",
      tagline: "Event Lifecycle State Machine, Dynamic Menu Pricing & Workforce Coordination",
      projectDesc:
        "Multi-tenant catering management SaaS coordinating event inquiries, automated menu package pricing, quotation negotiation, staff conflict detection, and invoicing.",
      category: "Hospitality & Workforce Operations",
      status: "Completed",
      color: "#6366F1",
      tech: ["Python FastAPI", "PostgreSQL", "SQLAlchemy", "React 18", "TanStack Query"],
      metrics: [
        { label: "Lifecycle Engine", value: "8-State" },
        { label: "RBAC Matrix", value: "49 Keys" },
        { label: "Conflict Checks", value: "Automated" }
      ],
      footerLink: []
    }
  ],
  display: true
};

export const openSource = {
  title: "Open Source Projects",
  subtitle: "OPEN-SOURCE CODEBASES, UTILITIES & TOOLS BUILT FOR DEVELOPERS",
  githubUserName: "Joes005",
  repos: [
    {
      name: "loan-amortization-core",
      description: "ACID-compliant transactional loan repayment and reducing-balance amortization calculation engine with row-level locks.",
      language: "JavaScript",
      languageColor: "#F7DF1E",
      stars: 48,
      forks: 14,
      url: "https://github.com/Joes005"
    },
    {
      name: "fastapi-llm-orchestrator",
      description: "Async Python FastAPI boilerplate for streaming LLM responses with tool-calling and structured Pydantic outputs.",
      language: "Python",
      languageColor: "#3572A5",
      stars: 62,
      forks: 21,
      url: "https://github.com/Joes005"
    },
    {
      name: "cardio-risk-ml-pipeline",
      description: "End-to-end Machine Learning pipeline for patient risk stratification using Random Forest and Pandas feature engineering.",
      language: "Python",
      languageColor: "#3572A5",
      stars: 39,
      forks: 12,
      url: "https://github.com/Joes005"
    },
    {
      name: "catering-shift-scheduler",
      description: "Concurrent shift reservation and booking algorithm using Redis atomic locks and MySQL transaction boundaries.",
      language: "Node.js",
      languageColor: "#22C55E",
      stars: 31,
      forks: 8,
      url: "https://github.com/Joes005"
    },
    {
      name: "laravel-rbac-starter",
      description: "Lightweight role-based access control and student exam submission buffer for institutional portals.",
      language: "PHP",
      languageColor: "#4F5D95",
      stars: 29,
      forks: 7,
      url: "https://github.com/Joes005"
    },
    {
      name: "mysql-inventory-ledger",
      description: "Double-entry multi-warehouse inventory movement ledger schema with automated reorder trigger calculations.",
      language: "SQL",
      languageColor: "#e38c00",
      stars: 41,
      forks: 11,
      url: "https://github.com/Joes005"
    }
  ],
  display: true
};

export const achievementSection = {
  title: "Competencies & Core Mastery 🏆",
  subtitle: "Verified milestones, technical credentials, and academic honors",
  achievementsCards: [
    {
      title: "B.Tech in Artificial Intelligence & Data Science",
      subtitle: "Honors degree specializing in Machine Learning, Statistical Inference, and Database Architectures.",
      issuer: "Undergraduate Degree · Tamil Nadu",
      date: "2020 — 2024",
      icon: "Award",
      badge: "Degree Qualification",
      footerLink: [
        { name: "View Qualification", url: "/about" }
      ]
    },
    {
      title: "Full Stack Software Engineering",
      subtitle: "Production engineering in modern React 19, Node.js REST APIs, Laravel, and MySQL database optimization.",
      issuer: "Core Stack Mastery",
      date: "2023 — Present",
      icon: "Award",
      badge: "Core Competency",
      footerLink: [
        { name: "View Skills", url: "/skills" }
      ]
    },
    {
      title: "AI & Machine Learning Foundations",
      subtitle: "Hands-on implementation of supervised classification, NumPy, Pandas, and LLM API integrations.",
      issuer: "Applied Data Science",
      date: "2023 — 2024",
      icon: "Brain",
      badge: "Specialization",
      footerLink: [
        { name: "View Projects", url: "/projects" }
      ]
    },
    {
      title: "Relational Database Design & ACID Optimization",
      subtitle: "Normalized schema design, query plan profiling, row-level locking, and MySQL performance tuning.",
      issuer: "Database Architecture",
      date: "2023 — 2024",
      icon: "Database",
      badge: "System Design",
      footerLink: [
        { name: "View Case Studies", url: "/projects/loan-management-system" }
      ]
    }
  ],
  display: true
};

export const contactInfo = {
  title: "Reach Out to Levin Joeshwa! ☎️",
  subtitle: "DISCUSS A PROJECT OR JUST WANT TO SAY HI? MY INBOX IS OPEN FOR ALL.",
  number: "+91 8838415403",
  email_address: "levinjoeshwa.dev@gmail.com",
  location: "Tamil Nadu, India",
  isHireable: true,
  bio: "Full Stack Developer focused on building modern web applications, scalable backend systems, and AI-powered solutions. Open to full-time roles, freelance projects, and high-impact software engineering opportunities."
};
