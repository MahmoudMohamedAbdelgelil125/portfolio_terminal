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
  stack: ["Python", "Django", "FastAPI", "Node.js", "PostgreSQL", "Redis", "Docker", "AWS", "RabbitMQ", "Celery", "GraphQL"],

  skills: [
    {
      category: "Languages",
      items: ["Python", "JavaScript", "TypeScript", "SQL", "Bash"],
    },
    {
      category: "Frameworks",
      items: ["Django", "Django REST Framework", "FastAPI", "Node.js / Express", "Celery"],
    },
    {
      category: "Databases",
      items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Elasticsearch"],
    },
    {
      category: "DevOps & Cloud",
      items: ["Docker", "AWS (EC2, S3, RDS)", "GitHub Actions", "Nginx", "Linux"],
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
      name: "ecommerce-api",
      description:
        "Full-featured e-commerce backend with product management, order processing, payment integration, and async task handling via Celery. Includes JWT auth, rate limiting, and admin dashboard APIs.",
      tags: ["Django", "PostgreSQL", "Redis", "Celery"],
      github: "https://github.com/MahmoudMohamedAbdelgelil125",
    },
    {
      name: "realtime-chat-service",
      description:
        "Scalable real-time messaging service supporting multiple chat rooms, direct messaging, and presence tracking. Uses WebSocket connections with Redis pub/sub for message broadcasting across instances.",
      tags: ["FastAPI", "WebSockets", "Redis", "Docker"],
      github: "https://github.com/MahmoudMohamedAbdelgelil125",
    },
    {
      name: "task-management-system",
      description:
        "Project and task management API with team collaboration features, real-time notifications, file attachments via S3, and role-based access control. GraphQL API with subscription support.",
      tags: ["Node.js", "MongoDB", "GraphQL", "JWT"],
      github: "https://github.com/MahmoudMohamedAbdelgelil125",
    },
    {
      name: "blog-platform-api",
      description:
        "RESTful blog platform backend with full-text search via Elasticsearch, media file management on S3, comment threading, tag system, and analytics endpoints.",
      tags: ["Django", "DRF", "Elasticsearch", "AWS S3"],
      github: "https://github.com/MahmoudMohamedAbdelgelil125",
    },
  ],

  experience: [
    {
      title: "Backend Engineer",
      company: "Software Company",
      type: "Full-time",
      period: "2023 — Present",
      description:
        "Designing and maintaining RESTful APIs serving thousands of daily requests. Optimizing database queries, reducing response times by 40%. Leading backend architecture decisions and code reviews for a team of 4 developers.",
    },
    {
      title: "Junior Backend Developer",
      company: "Tech Startup",
      type: "Full-time",
      period: "2022 — 2023",
      description:
        "Built and integrated third-party APIs for payment processing and notifications. Developed internal tooling for data reporting and automated pipeline tasks using Celery and RabbitMQ.",
    },
    {
      title: "Backend Intern",
      company: "Digital Agency",
      type: "Internship",
      period: "2021 — 2022",
      description:
        "Assisted in developing Django-based web applications. Learned REST API design, database schema modeling, and deployment workflows using Docker and Nginx.",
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
