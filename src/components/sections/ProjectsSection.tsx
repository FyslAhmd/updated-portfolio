"use client";

import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import { ExternalLink } from "lucide-react";

export function ProjectsSection() {
  return (
    <section 
      id="allWorkSection" 
      className="mx-auto px-4 relative pb-8 sm:pb-16 max-w-7xl before:content-[''] before:absolute before:w-px before:bg-[#1788ae] before:left-1/2 before:-translate-x-1/2 before:top-20 before:bottom-0 before:hidden sm:before:block"
    >
      {/* Section Title */}
      <h2 
        className="text-3xl sm:text-[40px] bg-[#111] relative z-10 font-bold px-4 py-2 w-max mx-auto text-center text-[#1788ae] sm:border-b-2 border-[#1788ae]"
        style={{ fontFamily: 'var(--font-spartan)' }}
      >
        Latest Works
      </h2>

      {/* Projects List */}
      {projects.map((project, index) => {
        const isEven = index % 2 === 0;
        
        return (
          <div
            key={project.id}
            className={`flex flex-col sm:flex-row gap-4 mt-12 sm:gap-20 items-center ${
              index === 0 ? "sm:mt-20" : "sm:mt-20"
            } relative`}
          >
            {/* Timeline Line - Left Side */}
            {isEven && (
              <div className="h-px left-1/4 right-1/2 bg-[#1788ae] absolute top-1/2 hidden sm:block" />
            )}

            {/* Timeline Dot */}
            <Link
              href={project.liveUrl}
              target="_blank"
              className="w-4 h-4 rounded-full border-[3px] absolute left-1/2 -translate-x-1/2 bg-[#111] z-10 hover:scale-110 ease-in-out duration-100 hidden sm:block"
              style={{ borderColor: project.color }}
            />

            {/* Timeline Line - Right Side */}
            {!isEven && (
              <div className="h-px left-1/2 right-1/4 bg-[#1788ae] absolute top-1/2 hidden sm:block" />
            )}

            {/* Project Image - Left or Right based on index */}
            <Link
              href={project.liveUrl}
              target="_blank"
              className={`flex w-full relative justify-center sm:justify-start ${
                isEven ? "" : "order-1 sm:order-2"
              }`}
            >
              <div
                className={`flex flex-col items-center relative group ${
                  isEven ? "hover:scale-105 ease-in-out sm:mr-auto duration-200" : "sm:hover:scale-105 ease-in-out duration-200 sm:ml-auto"
                }`}
              >
                <Image
                  className={`max-w-[400px] w-full ${isEven ? "mr-auto" : ""} relative z-10 drop-shadow-[0_0px_60px_rgba(59,130,246,0.6)]`}
                  src={project.image}
                  alt={project.title}
                  width={400}
                  height={300}
                  priority={index < 2}
                />
                <span
                  className="font-semibold flex group-hover:-top-14 ease-jump duration-200 sm:absolute left-1/2 sm:-translate-x-1/2 top-5 px-2 py-1 text-sm sm:text-base mt-2 rounded w-max items-center gap-1 after:hidden sm:after:block after:w-4 after:h-4 after:bg-inherit after:absolute after:left-1/2 after:-translate-x-1/2 after:rotate-45 after:-bottom-2"
                  style={{ backgroundColor: project.color }}
                >
                  {project.title}
                  <ExternalLink className="w-4 h-4" />
                </span>
              </div>
            </Link>

            {/* Project Details - Right or Left based on index */}
            <div className={`w-full ${isEven ? "" : "order-2 sm:order-1"}`}>
              <h3
                className="font-bold text-2xl md:text-4xl"
                style={{ color: project.color }}
              >
                {project.title}
              </h3>
              <span
                className="text-base md:text-lg"
                style={{ color: project.color }}
              >
                ({project.subtitle})
              </span>
              <p className="text-justify text-sm md:text-base mt-2">
                {project.description}
              </p>

              {/* Technologies */}
              <ul className="flex flex-wrap gap-2 mt-2">
                {project.technologies.map((tech, techIndex) => (
                  <li
                    key={techIndex}
                    className="border rounded-[50px] border-[#999] px-2.5 py-[5px] text-sm md:text-base"
                  >
                    #{tech.toLowerCase().replace(/\./g, "")}
                  </li>
                ))}
              </ul>

              {/* GitHub Button */}
              <div className="text-center">
                <button
                  className="my-4 border px-4 py-2 rounded-full hover:text-black transition-colors duration-200"
                  style={{
                    borderColor: "#999",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = project.color;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                  }}
                >
                  <Link href={project.githubUrl} target="_blank">
                    Github Repo
                  </Link>
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
