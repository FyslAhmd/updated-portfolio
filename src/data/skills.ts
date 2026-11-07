export type SkillCategory =
  | "languages"
  | "frontend"
  | "backend"
  | "database"
  | "devops"
  | "tools";

export interface Skill {
  name: string;
  level: number;
  category: SkillCategory;
}

export const skills: Skill[] = [
  // Languages
  { name: "JavaScript", level: 90, category: "languages" },
  { name: "TypeScript", level: 85, category: "languages" },
  { name: "SQL", level: 75, category: "languages" },
  { name: "Python", level: 65, category: "languages" },

  // Frontend
  { name: "React.js", level: 90, category: "frontend" },
  { name: "Next.js", level: 85, category: "frontend" },
  { name: "Redux Toolkit", level: 75, category: "frontend" },
  { name: "TanStack Query", level: 80, category: "frontend" },
  { name: "Shadcn/UI", level: 85, category: "frontend" },
  { name: "Framer Motion", level: 75, category: "frontend" },

  // Backend
  { name: "Node.js", level: 85, category: "backend" },
  { name: "Express.js", level: 85, category: "backend" },
  { name: "NestJS", level: 80, category: "backend" },
  { name: "REST APIs", level: 90, category: "backend" },
  { name: "JWT Authentication", level: 80, category: "backend" },

  // Databases & ORM
  { name: "PostgreSQL", level: 75, category: "database" },
  { name: "MySQL", level: 70, category: "database" },
  { name: "MongoDB", level: 80, category: "database" },
  { name: "Prisma ORM", level: 75, category: "database" },

  // Cloud & DevOps
  { name: "AWS (EC2, S3, IAM)", level: 70, category: "devops" },
  { name: "CI/CD", level: 75, category: "devops" },
  { name: "Linux", level: 70, category: "devops" },
  { name: "Nginx", level: 65, category: "devops" },

  // Tools
  { name: "Git", level: 90, category: "tools" },
  { name: "GitHub", level: 90, category: "tools" },
  { name: "Postman", level: 85, category: "tools" },
  { name: "Swagger/OpenAPI", level: 80, category: "tools" },
];

export const skillCategories: Record<
  SkillCategory,
  { title: string; color: string }
> = {
  languages: {
    title: "Languages",
    color: "#a78bfa",
  },
  frontend: {
    title: "Frontend",
    color: "#4595eb",
  },
  backend: {
    title: "Backend",
    color: "#1788ae",
  },
  database: {
    title: "Databases & ORM",
    color: "#47afa1",
  },
  devops: {
    title: "Cloud & DevOps",
    color: "#fc815c",
  },
  tools: {
    title: "Tools",
    color: "#ffe578",
  },
};
