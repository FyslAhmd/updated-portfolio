"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skills, skillCategories } from "@/data/skills";
import { 
  FaHtml5, FaJs, FaReact, FaNodeJs, FaDocker, FaGithub, FaFigma 
} from "react-icons/fa";
import { 
  SiTypescript, SiNextdotjs, SiTailwindcss, SiFramer, SiReactquery, 
  SiExpress, SiMongodb, SiPostgresql, SiMysql, SiFirebase, SiPostman, SiVite 
} from "react-icons/si";

// Icon mapping
const iconMap: { [key: string]: any } = {
  "HTML/CSS": FaHtml5,
  "JavaScript": FaJs,
  "TypeScript": SiTypescript,
  "React.js": FaReact,
  "Next.js": SiNextdotjs,
  "Tailwind CSS": SiTailwindcss,
  "Framer Motion": SiFramer,
  "TanStack Query": SiReactquery,
  "Node.js": FaNodeJs,
  "Express.js": SiExpress,
  "MongoDB": SiMongodb,
  "PostgreSQL": SiPostgresql,
  "MySQL": SiMysql,
  "Firebase": SiFirebase,
  "Git/GitHub": FaGithub,
  "Docker": FaDocker,
  "Figma": FaFigma,
  "Postman": SiPostman,
  "Vite": SiVite,
};

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>("frontend");

  const categories = [
    { id: "frontend", label: "Frontend" },
    { id: "backend", label: "Backend" },
    { id: "tools", label: "Tools" },
  ];

  const filteredSkills = skills.filter(skill => skill.category === activeCategory);

  return (
    <section id="skills" className="bg-[#111] py-20 max-w-7xl mx-auto relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-[40px] font-bold text-[#1788ae] mb-4" style={{ fontFamily: 'var(--font-spartan)' }}>
            Technical Proficiency
          </h2>
          <p className="text-[#b0b2c3] max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and tools I use to build digital products.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 border ${
                activeCategory === category.id
                  ? "bg-[#1788ae] text-white border-[#1788ae] shadow-[0_0_20px_rgba(23,136,174,0.3)]"
                  : "bg-transparent text-[#b0b2c3] border-[#333] hover:border-[#1788ae] hover:text-white"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div 
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const Icon = iconMap[skill.name] || FaHtml5;
              const categoryColor = 
                skill.category === 'frontend' ? skillCategories.frontend.color :
                skill.category === 'backend' ? skillCategories.backend.color :
                skillCategories.tools.color;

              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  key={skill.name}
                  className="group relative bg-[#191919] p-6 rounded-xl border border-[#333] hover:border-opacity-100 transition-all duration-300 hover:-translate-y-1"
                  style={{ 
                    borderColor: 'rgba(51, 51, 51, 1)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = categoryColor;
                    e.currentTarget.style.boxShadow = `0 0 20px ${categoryColor}20`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(51, 51, 51, 1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  {/* Icon & Name */}
                  <div className="flex flex-col items-center text-center gap-4 mb-4">
                    <div 
                      className="p-4 rounded-full bg-[#111] border border-[#333] group-hover:scale-110 transition-transform duration-300"
                      style={{ color: categoryColor }}
                    >
                      <Icon className="text-3xl" />
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-[#1788ae] transition-colors">
                      {skill.name}
                    </h3>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-[#111] rounded-full h-1.5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: categoryColor }}
                    />
                  </div>
                  
                  {/* Percentage Tooltip (Visible on Hover) */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-xs font-bold" style={{ color: categoryColor }}>
                      {skill.level}%
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
