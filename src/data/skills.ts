export interface Skill {
  name: string;
  level: number; // 0-100
  category: "frontend" | "backend" | "tools";
}

export const skills: Skill[] = [
  // Frontend
  { name: "HTML", level: 90, category: "frontend" },
  { name: "Tailwind CSS", level: 80, category: "frontend" },
  { name: "JavaScript", level: 80, category: "frontend" },
  { name: "React.js", level: 80, category: "frontend" },
  
  // Backend
  { name: "Node.js", level: 40, category: "backend" },
  { name: "Express.js", level: 40, category: "backend" },
  { name: "MongoDB", level: 55, category: "backend" },
  
  // Tools
  { name: "Git", level: 85, category: "tools" },
  { name: "GitHub", level: 85, category: "tools" },
  { name: "Figma", level: 40, category: "tools" },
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
