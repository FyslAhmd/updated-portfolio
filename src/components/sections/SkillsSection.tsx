"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  skills,
  skillCategories,
  type SkillCategory,
} from "@/data/skills";
import type { IconType } from "react-icons";
import {
  FaAws,
  FaCode,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaJs,
  FaLinux,
  FaNodeJs,
  FaPython,
  FaReact,
} from "react-icons/fa";
import {
  SiExpress,
  SiFramer,
  SiJsonwebtokens,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNginx,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiReactquery,
  SiRedux,
  SiShadcnui,
  SiSwagger,
  SiTypescript,
} from "react-icons/si";

// Icon mapping
const iconMap: Record<string, IconType> = {
  "JavaScript": FaJs,
  "TypeScript": SiTypescript,
  SQL: FaDatabase,
  Python: FaPython,
  "React.js": FaReact,
  "Next.js": SiNextdotjs,
  "Redux Toolkit": SiRedux,
  "Framer Motion": SiFramer,
  "TanStack Query": SiReactquery,
  "Shadcn/UI": SiShadcnui,
  "Node.js": FaNodeJs,
  "Express.js": SiExpress,
  NestJS: SiNestjs,
  "REST APIs": FaCode,
  "JWT Authentication": SiJsonwebtokens,
  "MongoDB": SiMongodb,
  "PostgreSQL": SiPostgresql,
  "MySQL": SiMysql,
  "Prisma ORM": SiPrisma,
  "AWS (EC2, S3, IAM)": FaAws,
  "CI/CD": FaCode,
  Linux: FaLinux,
  Nginx: SiNginx,
  Git: FaGitAlt,
  GitHub: FaGithub,
  "Postman": SiPostman,
  "Swagger/OpenAPI": SiSwagger,
};

export function SkillsSection() {
  const [activeCategory, setActiveCategory] =
    useState<SkillCategory>("languages");

  const categories = (Object.keys(skillCategories) as SkillCategory[]).map(
    (id) => ({ id, label: skillCategories[id].title })
  );

  const filteredSkills = skills.filter(
    (skill) => skill.category === activeCategory
  );

  return (
    <section id="skills" className="bg-[#111] py-20 max-w-7xl mx-auto relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-[40px] font-bold text-[#1788ae] mb-4" style={{ fontFamily: 'var(--font-spartan)' }}>
            Technical Proficiency
          </h2>
          <p className="text-[#b0b2c3] max-w-2xl mx-auto">
            The languages, frameworks, infrastructure, and tools I use to build
            reliable production applications.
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
              const Icon = iconMap[skill.name] || FaCode;
              const categoryColor = skillCategories[skill.category].color;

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
