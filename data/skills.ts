import { Skill } from "@/types";

export const skills: Skill[] = [
  // Languages
  { name: "JavaScript (ES6+)", icon: "javascript", category: "Languages" },
  { name: "TypeScript", icon: "typescript", category: "Languages" },
  { name: "PHP", icon: "php", category: "Languages" },
  { name: "Python", icon: "python", category: "Languages" },
  { name: "C", icon: "c", category: "Languages" },
  { name: "SQL", icon: "sql", category: "Languages" },
  { name: "GraphQL", icon: "graphql", category: "Languages" },

  // Frameworks & Backend
  { name: "Node.js", icon: "nodejs", category: "Frameworks" },
  { name: "Express.js", icon: "express", category: "Frameworks" },
  { name: "Laravel", icon: "laravel", category: "Frameworks" },
  { name: "AdonisJS", icon: "adonisjs", category: "Frameworks" },
  { name: "GraphQL Yoga", icon: "graphql", category: "Frameworks" },
  { name: "React", icon: "react", category: "Frameworks" },
  { name: "React Native", icon: "react-native", category: "Frameworks" },
  { name: "Vue.js", icon: "vuejs", category: "Frameworks" },
  { name: "Next.js", icon: "nextjs", category: "Frameworks" },

  // Databases
  { name: "PostgreSQL", icon: "postgresql", category: "Databases" },
  { name: "MySQL", icon: "mysql", category: "Databases" },
  { name: "MongoDB", icon: "mongodb", category: "Databases" },
  { name: "Redis", icon: "redis", category: "Databases" },
  { name: "PGVector", icon: "postgresql", category: "Databases" },
  { name: "Firebase", icon: "firebase", category: "Databases" },

  // AI/ML
  { name: "RAG Pipelines", icon: "ai", category: "AI/ML" },
  { name: "OpenAI API", icon: "openai", category: "AI/ML" },
  { name: "Vector Search", icon: "search", category: "AI/ML" },
  { name: "Hybrid Search (BM25 + Vector)", icon: "search", category: "AI/ML" },
  { name: "Prompt Engineering", icon: "ai", category: "AI/ML" },
  { name: "Embedding Models", icon: "ai", category: "AI/ML" },

  // Payments
  { name: "Paystack", icon: "paystack", category: "Payments" },
  { name: "Stripe", icon: "stripe", category: "Payments" },
  { name: "Escrow Flows", icon: "payment", category: "Payments" },
  { name: "Subscription Billing", icon: "payment", category: "Payments" },

  // DevOps
  { name: "AWS (EC2, S3)", icon: "aws", category: "DevOps" },
  { name: "Docker", icon: "docker", category: "DevOps" },
  { name: "Docker Compose", icon: "docker", category: "DevOps" },
  { name: "Nginx", icon: "nginx", category: "DevOps" },
  { name: "PM2", icon: "pm2", category: "DevOps" },
  { name: "GitHub Actions CI/CD", icon: "github", category: "DevOps" },
  { name: "Linux/Shell", icon: "linux", category: "DevOps" },

  // Tools
  { name: "Git", icon: "github", category: "Tools" },
  { name: "Prisma", icon: "prisma", category: "Tools" },
  { name: "Jest", icon: "jest", category: "Tools" },
  { name: "Postman", icon: "postman", category: "Tools" },
  { name: "Figma", icon: "figma", category: "Tools" },
  { name: "VS Code", icon: "vscode", category: "Tools" },
];
