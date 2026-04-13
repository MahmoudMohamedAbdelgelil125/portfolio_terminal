export const portfolioData = {
  name: "Mahmoud Mohamed",
  username: "mahmoud",
  title: "Backend Engineer",
  subtitle: "Building scalable systems & clean APIs",
  email: "mahmoudmohamedabdelgelil125@gmail.com",
  github: "https://github.com/MahmoudMohamedAbdelgelil125",
  linkedin: "https://linkedin.com/in/mahmoud-abdelgelil",
  location: "Egypt",
  bio: [
    "Passionate backend engineer specializing in building scalable,",
    "high-performance systems and RESTful APIs.",
    "I turn complex problems into elegant, maintainable solutions.",
  ],
  stack: ["Python", "C#", "ASP.NET Core", "Django", "FastAPI", "PostgreSQL", "SQL Server", "Redis", "Docker", "AWS", "Firebase"],

  skills: [
    {
      category: "Languages",
      items: ["Python", "C#", "JavaScript", "TypeScript", "SQL", "Bash"],
    },
    {
      category: "Frameworks",
      items: ["ASP.NET Core", "Entity Framework", "Django", "FastAPI", "Node.js / Express", "Celery"],
    },
    {
      category: "Databases",
      items: ["PostgreSQL", "SQL Server", "MySQL", "MongoDB", "Redis", "SQLite"],
    },
    {
      category: "DevOps & Cloud",
      items: ["Docker", "AWS (EC2, S3, RDS)", "Firebase", "GitHub Actions", "Nginx", "Linux"],
    },
    {
      category: "Messaging",
      items: ["RabbitMQ", "Kafka", "WebSockets", "REST APIs", "GraphQL"],
    },
    {
      category: "Tools",
      items: ["Git / GitHub", "Postman", "Swagger / OpenAPI", "Jira", "VS Code"],
    },
  ],

  projects: [
    {
      name: "Quran Application",
      description:
        "Comprehensive backend RESTful API providing access to complete Quran data. Features advanced search capabilities across Arabic and English text, bookmark management, and reading history tracking for all 114 Surahs.",
      tags: ["ASP.NET Core 8", "Entity Framework", "SQLite", "REST API"],
      github: "https://github.com/MahmoudMohamedAbdelgelil125",
    },
    {
      name: "GradeA — LMS Platform",
      description:
        "Full-featured Learning Management System supporting multi-role authentication (students, instructors, administrators). Implements complex business logic for course enrollment, grade calculation, and academic record management.",
      tags: ["ASP.NET Core MVC", "SQL Server", "Identity Framework", "Authorization"],
      github: "https://github.com/MahmoudMohamedAbdelgelil125",
    },
    {
      name: "LectureRAG — AI Retrieval",
      description:
        "Intelligent information retrieval system leveraging semantic search and vector embeddings. Processes lecture PDFs and enables natural language question answering through advanced text chunking techniques.",
      tags: ["Python", "FastAPI", "ChromaDB", "Vector Embeddings"],
      github: "https://github.com/MahmoudMohamedAbdelgelil125",
    },
    {
      name: "StockDB — Inventory System",
      description:
        "Enterprise-grade inventory management backend with comprehensive CRUD operations. Features robust input validation, error handling, and efficient database interactions through Entity Framework Core.",
      tags: ["ASP.NET Core Web API", "SQL Server", "EF Core", "Validation"],
      github: "https://github.com/MahmoudMohamedAbdelgelil125",
    },
  ],

  experience: [
    {
      title: "Back End Developer",
      company: "Limitless Labs Egypt",
      type: "Part-time",
      period: "Mar 2026 — Present",
      description:
        "Contributed to backend development of a high-tech MVP at Limitless Labs Egypt, focusing on scalable architecture. Developed backend services using Python and Django, enhancing API response time by 15-25%. Implemented a real-time push notification system with Firebase Cloud Messaging for improved user engagement. Optimized PostgreSQL queries, achieving a 20-30% reduction in query execution time through efficient data modeling.",
    },
    {
      title: "Backend Developer Intern",
      company: "Telecom Egypt (WE)",
      type: "Internship",
      period: "Jul 2025 — Sep 2025",
      description:
        "Developed and maintained backend systems using ASP.NET Core and C#, delivering scalable services and RESTful APIs. Built and optimized RESTful APIs, enhancing application performance and reducing latency by 10-20%. Designed SQL Server database schemas and optimized queries for improved data retrieval efficiency. Collaborated within an Agile team to ensure reliable feature delivery through debugging, testing, and deployment cycles.",
    },
  ],

  achievements: [
    "Reduced API latency by 40% through query optimization and Redis caching strategies",
    "Designed microservices architecture that scaled to handle 10x traffic growth",
    "Completed multiple backend certifications in AWS, Docker, and system design",
    "Contributed to open-source Django packages with 100+ GitHub stars",
    "Led migration of legacy monolith to containerized microservices with zero downtime",
    "Faculty of Engineering graduate with distinction in Computer Engineering",
  ],
};
