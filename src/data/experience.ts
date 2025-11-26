export interface Experience {
  id: string;
  company: string;
  position: string;
  duration: string;
  startDate: string;
  endDate: string;
  location: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  companyLogo?: string;
  companyUrl?: string;
}

export const experiences: Experience[] = [
  {
    id: "company-1",
    company: "Bangladesh Rice Research Institute",
    position: "Fullstack Developer - Intern",
    duration: "3 months",
    startDate: "Sep 2025",
    endDate: "Present",
    location: "Gazipur, Bangladesh",
    description:
      "Developed and maintained full-stack web applications to support BRRI’s agricultural-advisory, data-collection, meteorological and farm-management systems for improved service delivery to farmers and stakeholders.",
    responsibilities: [
      "Built responsive frontends and scalable backends for systems like Agro-Advisory, Data Collection, Call Center Dashboard, Agromet Weather Station, and Intelligent Irrigation.",
      "Developed REST APIs, MySQL schemas, and data-flow integrations for farmer data, surveys, weather data, and advisory automation.",
      "Implemented CI/CD workflows and used Git for version control and collaborative development.",
      "Improved UI/UX and performance to support BRRI teams in delivering efficient, data-driven agricultural services.",
    ],
    technologies: [
      "React.js",
      "Javascript",
      "Node.js",
      "Express.js",
      "MySQL",
      "Tailwind CSS",
      "DaisyUI",
      "Framer Motion",
      "Git",
      "Rest API",
      "CI/CD",
    ],
    companyUrl: "https://brri.gov.bd/",
  },
  {
    id: "company-2",
    company: "StepNextGenAI",
    position: "Web Developer - Intern",
    duration: "4 Months",
    startDate: "August 2025",
    endDate: "Present",
    location: "Dhaka, Bangladesh",
    description:
      "Worked on AI-powered client projects, building modern full-stack applications and enhancing user interaction through intelligent automation.",
    responsibilities: [
      "Developed responsive and dynamic web applications using React.js, Next.js, Tailwind, Shadcn UI, and TypeScript.",
      "Built RESTful APIs, backend services, and database integrations using Node.js, Express.js, PostgreSQL, and Docker containers.",
      "Implemented real-time AI features, including voice & video interactions, custom AI agents, automated summaries, and chatbot auto-reply systems.",
      "Integrated SMS automation, auto-post generation, and other AI-driven enhancements for client platforms like Compass AI and NakshiBari.",
    ],
    technologies: [
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Docker",
      "Tailwind CSS",
      "DaisyUI",
      "Shadcn UI",
      "React Bits",
      "Framer Motion",
      "REST API",
      "Git",
    ],
    companyUrl: "https://stepnextgenai.com/",
  },
];
