export interface Skill {
  name: string;
  level: number; // 0-100
  category: "frontend" | "backend" | "tools";
}

export const skills: Skill[] = [
  // Frontend
  { name: "HTML/CSS", level: 95, category: "frontend" },
  { name: "JavaScript", level: 90, category: "frontend" },
  { name: "TypeScript", level: 85, category: "frontend" },
  { name: "React.js", level: 90, category: "frontend" },
  { name: "Next.js", level: 85, category: "frontend" },
  { name: "Tailwind CSS", level: 95, category: "frontend" },
  { name: "Framer Motion", level: 75, category: "frontend" },
  { name: "TanStack Query", level: 80, category: "frontend" },
  
  // Backend
  { name: "Node.js", level: 75, category: "backend" },
  { name: "Express.js", level: 75, category: "backend" },
  { name: "MongoDB", level: 80, category: "backend" },
  { name: "PostgreSQL", level: 60, category: "backend" },
  { name: "MySQL", level: 60, category: "backend" },
  { name: "Firebase", level: 85, category: "backend" },
  
  // Tools
  { name: "Git/GitHub", level: 90, category: "tools" },
  { name: "Docker", level: 60, category: "tools" },
  { name: "Figma", level: 70, category: "tools" },
  { name: "Postman", level: 85, category: "tools" },
  { name: "Vite", level: 90, category: "tools" },
];

export const skillCategories = {
  frontend: {
    title: "Frontend",
    color: "#4595eb",
  },
  backend: {
    title: "Backend",
    color: "#1788ae",
  },
  tools: {
    title: "Tools",
    color: "#47afa1",
  },
};
