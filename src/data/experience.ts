export interface Experience {
  id: string;
  company: string;
  position: string;
  duration: string;
  startDate: string;
  endDate: string;
  location?: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  companyUrl?: string;
}

export const experiences: Experience[] = [
  {
    id: "fb-international-bd",
    company: "FB International BD",
    position: "Full-Stack Developer & Team Lead",
    duration: "Current",
    startDate: "Feb 2026",
    endDate: "Present",
    description:
      "Lead a multidisciplinary team delivering production web applications across eCommerce, SaaS, AI, and business-management domains.",
    responsibilities: [
      "Lead a team of five across development, UI/UX, and graphic design, overseeing task planning, code reviews, technical decisions, and project delivery.",
      "Delivered 15+ web applications across eCommerce, SaaS, AI, and business-management domains.",
      "Develop and maintain production-grade applications with React.js, Next.js, Node.js, NestJS, Express.js, PostgreSQL, and MongoDB.",
      "Build and maintain scalable systems that support 1,000+ users across multiple applications.",
      "Oversee system architecture, database design, deployment, troubleshooting, and performance optimization.",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "Node.js",
      "NestJS",
      "Express.js",
      "PostgreSQL",
      "MongoDB",
      "System Architecture",
      "Performance Optimization",
    ],
  },
  {
    id: "bangladesh-rice-research-institute",
    company: "Bangladesh Rice Research Institute",
    position: "Full-Stack Developer",
    duration: "1 year",
    startDate: "Sep 2025",
    endDate: "Sep 2026",
    description:
      "Developed full-stack systems for agricultural advisory, data collection, call-center operations, weather monitoring, and intelligent irrigation.",
    responsibilities: [
      "Designed RESTful APIs, database schemas, and data-integration workflows for agricultural and IoT-based applications.",
      "Built systems that supported agricultural advisory, data collection, call-center operations, weather monitoring, and intelligent irrigation.",
      "Implemented version-control and CI/CD workflows to support development, deployment, and maintenance.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "REST APIs",
      "Database Design",
      "IoT",
      "CI/CD",
      "Git",
    ],
    companyUrl: "https://brri.gov.bd/",
  },
  {
    id: "step-next-gen-ai",
    company: "StepNextGenAI",
    position: "Web Developer",
    duration: "7 months",
    startDate: "Aug 2025",
    endDate: "Feb 2026",
    description:
      "Developed responsive, business-focused web applications and backend services, including AI-powered features and automated workflows.",
    responsibilities: [
      "Developed responsive applications with React.js and Next.js, backed by Node.js, Express.js, and PostgreSQL services.",
      "Integrated AI-powered features, SMS automation, and content-generation workflows into client applications.",
      "Collaborated across frontend, backend, and API development to deliver practical business software.",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "AI Integrations",
      "REST APIs",
    ],
    companyUrl: "https://stepnextgenai.com/",
  },
];
