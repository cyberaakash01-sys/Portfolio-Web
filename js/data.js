/**
 * Portfolio Configuration & Content Data — Aakash Samai
 * ----------------------------------------------------
 * Populated from Aakash Samai's resume. Update any field below
 * and the entire portfolio updates dynamically.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Aakash Samai",
    brandTag: "Aakash.dev",
    roleTitle: "B.Tech CSE Student · Aspiring AI & Backend Engineer",
    rotatingRoles: [
      "Aspiring AI & Backend Engineer",
      "FastAPI, Python & SQL Systems Builder",
      "Text-to-SQL & Full-Stack AI Developer",
      "B.Tech CSE · BGI Hackathon 2K26 Runner-Up"
    ],
    availability: "Open to Internships & Entry-Level AI, Backend & Data Roles",
    location: "Indore, India · B.Tech CSE (2025–2029)",
    headline: "Building full-stack AI applications & resilient backend systems.",
    summary:
      "Computer Science undergraduate who builds full-stack and AI-powered applications from scratch—from database design and FastAPI backend APIs to responsive user interfaces. Experienced in shipping under hackathon pressure with a 2nd-place finish among 600+ teams.",
    aboutExtended: [
      "I am a Computer Science Engineering undergraduate at Sushila Devi Bansal College of Technology (2025–2029, 7.81 CGPA in 1st year) focused on Artificial Intelligence, Backend Engineering, and Data Engineering—looking for internships and entry-level engineering roles.",
      "Skilled in Python, C++, SQL, FastAPI, React, MySQL, PostgreSQL, AWS RDS, Supabase, Firebase, and Cloud Firestore. I build end-to-end systems like QURA AI (Text-to-SQL with read-only SQL guardrails for AWS Winter Hacks 2026) and secured 2nd Place among 600+ teams (2,800+ participants) at BGI Hackathon 2K26 with Team TraceForce.",
      "Beyond coursework, I am building the Tech Builder student community at my college to help peers learn AI and backend development, actively preparing for Google & Microsoft Student Ambassador programs, and participating in developer events such as GDG Indore 2026."
    ],
    phone: "",
    phoneRaw: "8602887719",
    showPhoneInContact: false,
    email: "tumpasamai7@gmail.com",
    resumeUrl: "assets/Aakash_Samai_Resume.pdf",
    // Optional: get a free key at https://web3forms.com (works on localhost & Vercel).
    // Leave empty "" to use FormSubmit (works once hosted on a live URL like Vercel).
    web3formsAccessKey: "",
    socials: {
      github: "https://github.com/cyberaakash01-sys",
      linkedin: "https://www.linkedin.com/in/aakash-samai-as18",
      twitter: "https://x.com/Akash_18s"
    }
  },

  metrics: [
    { value: 2, suffix: "nd", label: "BGI Hackathon 2K26 (600+ Teams)", decimals: 0 },
    { value: 2800, suffix: "+", label: "Hackathon Participants Competed", decimals: 0 },
    { value: 7.81, suffix: "", label: "B.Tech CSE CGPA (1st Year)", decimals: 2 },
    { value: 4, suffix: "+", label: "Deployed AI, DB & Backend Apps", decimals: 0 }
  ],

  education: [
    {
      degree: "B.Tech — Computer Science & Engineering",
      institution: "Sushila Devi Bansal College of Technology",
      period: "2025 – 2029",
      score: "7.81 CGPA (1st Year)"
    },
    {
      degree: "Class XII (CBSE)",
      institution: "Chameli Devi Public School, Indore",
      period: "2025",
      score: "67%"
    },
    {
      degree: "Class X (CBSE)",
      institution: "Chameli Devi Public School, Indore",
      period: "2023",
      score: "76.4%"
    }
  ],

  terminalTabs: {
    "whoami.json": `{
  "Name": "Aakash Samai",
  "Degree": "B.Tech CSE (2025-2029)",
  "CGPA": 7.81,
  "Focus": [
    "Artificial Intelligence & ML",
    "Backend & Database Engineering"
  ],
  "Latest_Build": "QURA AI (Text-to-SQL & Voice BI)",
  "Community": "Building Campus Tech Community @ Sushila Devi Bansal College",
  "Ambassador_prep": ["Google", "Microsoft"],
  "GitHub": "cyberaakash01-sys",
  "X": "@Akash_18s",
  "LinkedIn": "aakash-samai-as18"
}`,
    "stack.yaml": `ai_and_data:
  - Generative AI, Text-to-SQL, SQL Guardrails
  - Pandas, Matplotlib, ML Fundamentals

backend_and_databases:
  - Python, FastAPI, REST APIs, SQLAlchemy
  - PostgreSQL, MySQL, AWS RDS
  - Supabase, Firebase, Cloud Firestore

deployment_and_tools:
  - Vercel, Firebase Hosting, Streamlit Cloud
  - React, Git, GitHub, VS Code`,
    "hackathon.log": `[EVENT 01] Winter Hacks 2026 — Team QueryCraft (AWS Builder Center)
  [BUILD]  QURA AI (Text-to-SQL + Guardrails) | ID: 39AWN-2MJ67
  [LIVE]   https://quraai.duckdns.org

[EVENT 02] BGI Hackathon 2K26 — Team TraceForce
  [RANK]   2nd Place / 600+ Teams (2,800+ Participants)
  [LIVE]   https://ahaarsetu-64da3.web.app`
  },

  skillCategories: [
    { id: "all", label: "All Skills" },
    { id: "ai", label: "AI & Data" },
    { id: "backend", label: "Backend & Databases" },
    { id: "languages", label: "Languages & Core CS" },
    { id: "tools", label: "Web & Dev Tools" }
  ],

  skills: [
    // AI & Data (Core)
    {
      name: "Text-to-SQL & SQL Guardrails",
      category: "ai",
      core: true,
      level: 91,
      tag: "Natural Language Queries · Read-Only Safety",
      description: "Translating plain-language prompts into safe SQL queries with strict guardrails blocking destructive writes and SHOW commands."
    },
    {
      name: "Generative AI & ML Fundamentals",
      category: "ai",
      core: true,
      level: 89,
      tag: "GenAI Concepts · ML Workflows",
      description: "Understanding generative AI architectures, machine learning fundamentals, and applying AI workflows to real-world problems."
    },
    {
      name: "Python Data Stack (Pandas & Matplotlib)",
      category: "ai",
      core: true,
      level: 90,
      tag: "Analytics · Data Cleaning · Charts",
      description: "Processing structured datasets, computing performance aggregations, and building visual insights dashboards."
    },
    {
      name: "Streamlit & Interactive App Deployment",
      category: "ai",
      core: true,
      level: 89,
      tag: "Python Web Apps · Reporting · CSV Export",
      description: "Rapidly turning Python data & backend logic into deployed, interactive analytics web applications."
    },

    // Backend & Databases (Core)
    {
      name: "FastAPI & REST APIs",
      category: "backend",
      core: true,
      level: 91,
      tag: "Python APIs · Request Validation · Endpoints",
      description: "Designing and building fast, structured REST APIs in Python connecting database layers to responsive React frontends."
    },
    {
      name: "PostgreSQL & MySQL",
      category: "backend",
      core: true,
      level: 92,
      tag: "Relational Schema · SQL Queries · CRUD",
      description: "Designing normalized multi-table schemas, writing optimized SQL queries, and powering full-cycle CRUD backends."
    },
    {
      name: "AWS RDS",
      category: "backend",
      core: true,
      level: 86,
      tag: "Managed Cloud Relational DB · PostgreSQL & MySQL",
      description: "Integrating backend applications with managed relational databases on AWS RDS for structured storage and SQL querying."
    },
    {
      name: "Cloud Firestore & Firebase",
      category: "backend",
      core: true,
      level: 89,
      tag: "Firebase Auth · Real-Time Chat History · Hosting",
      description: "Integrating Firebase Authentication, Cloud Firestore real-time storage, and structured backend data workflows."
    },
    {
      name: "Supabase & SQLAlchemy",
      category: "backend",
      core: true,
      level: 89,
      tag: "Cloud Postgres · ORM · Data Modeling",
      description: "Integrating managed PostgreSQL backends with Python applications for persistent record management."
    },
    {
      name: "Database Design & Architecture",
      category: "backend",
      core: true,
      level: 90,
      tag: "ER Modeling · Integrity · Performance",
      description: "Structuring clean relational models across orders, customers, records, and analytics entities."
    },

    // Languages & Core CS
    {
      name: "Python & SQL",
      category: "languages",
      core: true,
      level: 93,
      tag: "Primary Languages · Backend, AI & Queries",
      description: "Building FastAPI backends, Text-to-SQL pipelines, relational database workflows, analytics engines, and deployed web apps."
    },
    {
      name: "C++ & C",
      category: "languages",
      core: true,
      level: 86,
      tag: "Systems · DSA · Competitive Problem Solving",
      description: "Strong foundation in memory-aware programming, algorithmic thinking, and core computer science."
    },
    {
      name: "Data Structures, Algorithms & OOP",
      category: "languages",
      core: true,
      level: 88,
      tag: "Core CS · Modular Design · Problem Solving",
      description: "Applying object-oriented architecture and algorithmic problem-solving to write clean, maintainable software."
    },

    // Web & Dev Tools
    {
      name: "React",
      category: "tools",
      core: true,
      level: 86,
      tag: "Responsive UI · Component State · API Integration",
      description: "Building interactive, responsive frontend interfaces wired to FastAPI REST APIs and Firebase Auth."
    },
    {
      name: "Vercel, Firebase & Cloud Hosting",
      category: "tools",
      core: true,
      level: 88,
      tag: "Vercel · Firebase Hosting · Streamlit Cloud",
      description: "Shipping static, frontend, and Python/Firebase applications from GitHub repositories to live production URLs."
    },
    {
      name: "Git & GitHub",
      category: "tools",
      core: false,
      level: 90,
      tag: "Version Control · Team Collaboration",
      description: "Managing repositories, team branches, iterative releases, and open-source project documentation."
    },
    {
      name: "HTML, CSS & Tkinter",
      category: "tools",
      core: false,
      level: 85,
      tag: "Web Interfaces · Desktop UI · VS Code",
      description: "Crafting clean user interfaces for web applications and database-backed desktop management tools."
    }
  ],

  strengths: [
    {
      icon: "cpu",
      title: "AI + Backend Problem Solving",
      badge: "Core Focus",
      description:
        "Combining Generative AI, Text-to-SQL, and SQL guardrails with FastAPI backend workflows so intelligent features run safely on real data."
    },
    {
      icon: "database",
      title: "Relational Database & SQL Craft",
      badge: "Backend Strength",
      description:
        "Strong command over MySQL, PostgreSQL, AWS RDS, Supabase, SQLAlchemy, Firebase, and Cloud Firestore—designing structured schemas and reliable CRUD pipelines."
    },
    {
      icon: "server",
      title: "End-to-End Build & Cloud Deployment",
      badge: "Builder Mindset",
      description:
        "Taking products from schema design and FastAPI APIs to React/Streamlit UIs and live deployments on Vercel, Firebase Hosting, and Streamlit Cloud."
    },
    {
      icon: "shield",
      title: "Community Leadership & Hackathon Grit",
      badge: "Leadership",
      description:
        "Building the Tech Builder college community, preparing for Google & Microsoft Student Ambassador roles, shipping QURA AI at Winter Hacks 2026, and securing 2nd place among 600+ teams at BGI Hackathon 2K26."
    }
  ],

  projectCategories: [
    { id: "all", label: "All Projects" },
    { id: "ai", label: "AI & Research" },
    { id: "backend", label: "Database & Backend" },
    { id: "analytics", label: "Analytics & Apps" }
  ],

  projects: [
    {
      id: "qura-ai",
      title: "QURA AI — AI Database & Analytics Platform",
      category: "ai",
      featured: true,
      summary:
        "Full-stack Text-to-SQL platform built with Team QueryCraft for AWS Winter Hacks 2026. Lets users query databases in plain language with FastAPI backend APIs, a responsive React frontend, Firebase Auth/Firestore, and strict read-only SQL guardrails.",
      impact: "AWS Winter Hacks 2026 · Team QueryCraft · Read-Only SQL Guardrails",
      stack: ["FastAPI", "React", "Firebase", "Cloud Firestore", "Text-to-SQL", "SQL Guardrails"],
      architecture: [
        "Built FastAPI backend APIs connected to a responsive React frontend for end-to-end plain-language database querying.",
        "Integrated Firebase Authentication and Cloud Firestore for secure sign-in and real-time chat history.",
        "Implemented read-only SQL guardrails that block destructive writes and SHOW queries to keep database execution safe.",
        "Built and submitted with Team QueryCraft for Winter Hacks (Bharat Builds Tour, Event 03) by WeMakeDevs & AWS Builder Center (team AWS EC2 event submission)."
      ],
      github: "https://github.com/pateldeepali2008-cmd/Query-Craft",
      demo: "https://quraai.duckdns.org"
    },
    {
      id: "aaharsetu",
      title: "Aaharsetu — AI-Driven Solution",
      category: "ai",
      featured: true,
      summary:
        "Award-winning AI-driven web platform built with Team TraceForce. Led technical research on system workflow, backend integration strategies, Firebase database structuring, and real-time data handling.",
      impact: "2nd Place among 600+ teams (2,800+ participants) · BGI Hackathon 2K26",
      stack: ["Firebase", "Real-Time DB", "AI Workflow", "Backend Integration", "Firebase Hosting"],
      architecture: [
        "Role: Technical Research & Firebase Workflow Implementation with Team TraceForce.",
        "Conducted technical research on end-to-end system workflow and backend integration strategies.",
        "Structured Firebase database collections for real-time data handling and responsive sync.",
        "Collaborated closely with teammates to test, refine, and deploy the live app on Firebase Hosting."
      ],
      github: "https://github.com/cyberaakash01-sys",
      demo: "https://ahaarsetu-64da3.web.app"
    },
    {
      id: "mst-marks-analyzer",
      title: "MST Marks Analyzer",
      category: "analytics",
      featured: true,
      summary:
        "Deployed web application for student MST marks management and performance analytics, backed by Supabase & PostgreSQL with full CRUD, visual insights, and automated report exports.",
      impact: "Live Cloud Deployment · Full CRUD + Automated CSV & Report Generation",
      stack: ["Python", "Streamlit", "Supabase", "PostgreSQL", "Pandas"],
      architecture: [
        "Integrated Supabase (PostgreSQL) database for reliable cloud storage and student record management.",
        "Implemented complete CRUD operations to add, update, and delete student academic records cleanly.",
        "Built automated analytics calculating total marks, averages, and interactive performance visualizations.",
        "Added one-click CSV export and structured report generation for faculty/student performance summaries."
      ],
      github: "https://github.com/cyberaakash01-sys/MST_Marks_Analyzer",
      demo: "https://mstmarksanalyzer-m0p7.streamlit.app"
    },
    {
      id: "car-showroom-dbms",
      title: "Car Showroom Management System",
      category: "backend",
      featured: true,
      summary:
        "Complete database-driven management system powered by Python and MySQL featuring normalized multi-entity schemas, SQL CRUD pipelines, and Pandas/Matplotlib business dashboards.",
      impact: "5-Entity Relational Schema · Integrated Sales & Employee Analytics",
      stack: ["Python", "MySQL", "SQL", "Tkinter", "Pandas", "Matplotlib"],
      architecture: [
        "Designed a normalized relational database schema connecting cars, customers, employees, orders, and payments.",
        "Implemented parameterized SQL CRUD queries for accurate inventory, order, and customer data management.",
        "Integrated Pandas pipelines for sales, revenue, customer, and employee performance analysis.",
        "Built Matplotlib data visualization dashboards to surface actionable showroom business insights."
      ],
      github: "https://github.com/cyberaakash01-sys/Car_Showroom_DBMS",
      demo: ""
    }
  ],

  achievements: [
    {
      year: "Dec 2026",
      badge: "Certificate ID: 39AWN-2MJ67",
      title: "Winter Hacks — Bharat Builds Tour (Event 03)",
      organization: "WeMakeDevs × AWS Builder Center · Team QueryCraft",
      description:
        "Participated in Winter Hacks (December 17–20, 2026) with Team QueryCraft, building QURA AI—a full-stack Text-to-SQL platform with read-only SQL guardrails (team AWS EC2 hackathon submission)."
    },
    {
      year: "May 2026",
      badge: "2nd Position · 600+ Teams",
      title: "2nd Place — BGI Hackathon 2K26",
      organization: "Cybersecurity, Blockchain & Trust Domain · Team TraceForce",
      description:
        "Secured 2nd position among 600+ teams (2,800+ participants) by engineering Aaharsetu—leading technical research, Firebase workflow implementation, real-time data structuring, and live hosting deployment."
    },
    {
      year: "2026",
      badge: "Community & Advocacy",
      title: "Building \"Tech Builder\" & Student Ambassador Prep",
      organization: "Sushila Devi Bansal College of Technology · Google & Microsoft Programs",
      description:
        "Establishing the Tech Builder student community on campus to foster peer learning in AI, backend engineering, and open-source building, while preparing for Google & Microsoft Student Ambassador programs."
    },
    {
      year: "2026",
      badge: "Tech Events & Fests",
      title: "GDG Indore 2026 & Developer Tech Fests",
      organization: "Google Developer Groups Indore & Regional Tech Community",
      description:
        "Attended GDG Indore 2026 and tech fests to learn directly from industry engineers on cloud architecture, applied AI workflows, and modern developer tooling."
    },
    {
      year: "2025 – 2029",
      badge: "Academics",
      title: "B.Tech in Computer Science & Engineering (7.81 CGPA)",
      organization: "Sushila Devi Bansal College of Technology",
      description:
        "Building strong core computer science foundations in Data Structures & Algorithms, OOP, C++, Python, and Database Management Systems while deploying live apps across Vercel, Firebase Hosting, and Streamlit Cloud."
    }
  ]
};
