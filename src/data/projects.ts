export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  image: string;
  liveUrl: string;
  githubUrl: string;
  color: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "daily-gigs",
    title: "Daily Gigs",
    subtitle: "Micro-Task Job Platform",
    description:
      "Daily Gigs is a micro-task platform with role-based dashboards, coin rewards, secure payments, and real-time task submission, enabling seamless collaboration between buyers and workers.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Vite",
      "Tailwind CSS",
      "DaisyUI",
      "Firebase Authentication",
      "Firebase Hosting",
      "Framer Motion",
      "AOS",
      "React Router",
      "TanStack React Query",
      "Recharts",
      "Stripe",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase Admin",
    ],
    image: "/assets/project/microjobs.png",
    liveUrl: "https://daily-gigs.web.app/",
    githubUrl: "https://github.com/FyslAhmd/histo-track-client",
    color: "#459bd5",
    featured: true,
  },
  {
    id: "histo-track",
    title: "Histo Track",
    subtitle: "Historical Artifacts Web",
    description:
      "HistoTrack, a full-stack web application that enables users to authenticate, manage and explore historical artifacts with features like liking, editing, and personalized viewing, all within a dynamic and user-friendly interface.",
    technologies: [
      "HTML",
      "CSS",
      "Tailwind",
      "DaisyUI",
      "JavaScript",
      "React.js",
      "Firebase Host",
      "Firebase Authentication",
      "Framer Motion",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    image: "/assets/project/histoTrack.png",
    liveUrl: "https://histotrack1.web.app/",
    githubUrl: "https://github.com/FyslAhmd/histo-track-client",
    color: "#fc815c",
    featured: false,
  },
  {
    id: "find-my-roomie",
    title: "Find My Roomie",
    subtitle: "Roommate Finder Web",
    description:
      "FindMyRoomie, a web application that helps users easily find roommates or post available rooms, offering personalized listings, search functionality, and a seamless user experience for hassle-free room sharing.",
    technologies: [
      "HTML",
      "CSS",
      "Tailwind",
      "DaisyUI",
      "JavaScript",
      "React.js",
      "Firebase Host",
      "Firebase Authentication",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    image: "/assets/project/roommate.png",
    liveUrl: "https://roommate-finder-3632.web.app/",
    githubUrl: "https://github.com/FyslAhmd/find-roomie-client",
    color: "#47afa1",
    featured: true,
  },
  {
    id: "app-store",
    title: "App Store",
    subtitle: "App Platform",
    description:
      "App Store website offers a wide range of apps for all your needs, from productivity tools to entertainment. Discover, download, and enjoy top-rated apps with a user-friendly browsing experience.",
    technologies: [
      "HTML",
      "CSS",
      "Tailwind",
      "DaisyUI",
      "JavaScript",
      "React.js",
      "Firebase Authentication",
      "Firebase Hosting",
      "Figma",
    ],
    image: "/assets/project/app-store.png",
    liveUrl: "https://app-store-f38bd.web.app/",
    githubUrl: "https://github.com/FyslAhmd/",
    color: "#459bd5",
    featured: false,
  },
  {
    id: "dragon-news",
    title: "Dragon News",
    subtitle: "News Website",
    description:
      "Stay informed with our news website, delivering the latest updates from around the world in real-time. From breaking news to in-depth analysis, we cover politics, technology, sports, and more.",
    technologies: [
      "HTML",
      "CSS",
      "Tailwind",
      "DaisyUI",
      "JavaScript",
      "React.js",
      "Firebase Authentication",
      "Firebase Hosting",
      "Figma",
    ],
    image: "/assets/project/dragon-news.png",
    liveUrl: "https://dragon-news-d59e1.web.app/",
    githubUrl: "https://github.com/FyslAhmd/dragon-news",
    color: "#ffe578",
    featured: false,
  },
  {
    id: "law-bd",
    title: "Law BD",
    subtitle: "Lawyer Booking Web",
    description:
      "Our lawyer booking website connects you with trusted legal professionals quickly and easily. Book consultations online and get expert legal help when you need it most.",
    technologies: [
      "HTML",
      "CSS",
      "Tailwind",
      "DaisyUI",
      "JavaScript",
      "React.js",
      "Netlify",
      "Figma",
    ],
    image: "/assets/project/law-bd.png",
    liveUrl: "https://find-lawyers-bd.netlify.app/",
    githubUrl: "https://github.com/FyslAhmd",
    color: "#fc815c",
    featured: false,
  },
];
