"use client";

import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import { ExternalLink } from "lucide-react";

export function ProjectsSection() {
  return (
    <section 
      id="allWorkSection" 
      className="mx-auto px-4 sm:px-6 lg:px-8 relative pb-12 sm:pb-24 max-w-7xl before:content-[''] before:absolute before:w-px before:bg-[#1788ae] before:left-1/2 before:-translate-x-1/2 before:top-20 before:bottom-0 before:hidden sm:before:block"
    >
      {/* Section Title */}
      <h2 
        className="text-3xl sm:text-4xl md:text-5xl bg-[#111] relative z-10 font-bold px-4 py-2 w-max mx-auto text-center text-[#1788ae] sm:border-b-2 border-[#1788ae]"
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
            className={`flex flex-col sm:flex-row gap-8 sm:gap-12 md:gap-20 items-center ${
              index === 0 ? "mt-12 sm:mt-20" : "mt-16 sm:mt-24"
            } relative`}
          >
            {/* Timeline Line - Left Side */}
            {isEven && (
              <div className="h-px left-1/4 right-1/2 bg-[#1788ae] absolute top-1/2 hidden sm:block" />
            )}

            {/* Timeline Dot */}
            {project.liveUrl ? (
              <Link
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title}`}
                className="w-4 h-4 rounded-full border-[3px] absolute left-1/2 -translate-x-1/2 bg-[#111] z-10 hover:scale-110 ease-in-out duration-100 hidden sm:block"
                style={{ borderColor: project.color }}
              />
            ) : (
              <div
                aria-hidden="true"
                className="w-4 h-4 rounded-full border-[3px] absolute left-1/2 -translate-x-1/2 bg-[#111] z-10 hidden sm:block"
                style={{ borderColor: project.color }}
              />
            )}

            {/* Timeline Line - Right Side */}
            {!isEven && (
              <div className="h-px left-1/2 right-1/4 bg-[#1788ae] absolute top-1/2 hidden sm:block" />
            )}

            {/* Project Image - Left or Right based on index */}
            <div
              className={`flex w-full sm:w-1/2 relative justify-center ${
                isEven ? "sm:justify-start" : "order-1 sm:order-2 sm:justify-end"
              }`}
            >
              {project.image && project.liveUrl ? (
                <Link
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex flex-col items-center relative group w-full max-w-[500px] ${
                    isEven
                      ? "hover:scale-105 ease-in-out sm:mr-auto duration-200"
                      : "sm:hover:scale-105 ease-in-out duration-200 sm:ml-auto"
                  }`}
                >
                  <Image
                    className={`w-full rounded-lg ${isEven ? "mr-auto" : "ml-auto"} relative z-10 drop-shadow-[0_0px_60px_rgba(59,130,246,0.6)]`}
                    src={project.image}
                    alt={project.title}
                    width={500}
                    height={350}
                    priority={index < 2}
                  />
                  <span
                    className="font-semibold flex group-hover:-top-14 ease-jump duration-200 sm:absolute left-1/2 sm:-translate-x-1/2 top-5 px-3 py-1.5 text-sm sm:text-base mt-4 sm:mt-0 rounded w-max items-center gap-2 after:hidden sm:after:block after:w-4 after:h-4 after:bg-inherit after:absolute after:left-1/2 after:-translate-x-1/2 after:rotate-45 after:-bottom-2 shadow-lg"
                    style={{ backgroundColor: project.color }}
                  >
                    {project.title}
                    <ExternalLink className="w-4 h-4" />
                  </span>
                </Link>
              ) : (
                <div
                  className={`relative flex min-h-[280px] w-full max-w-[500px] flex-col justify-between overflow-hidden rounded-lg border bg-linear-to-br from-[#191919] to-[#111] p-6 shadow-[0_0px_60px_rgba(59,130,246,0.25)] ${
                    isEven ? "sm:mr-auto" : "sm:ml-auto"
                  }`}
                  style={{ borderColor: project.color }}
                >
                  <div
                    className="absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-20 blur-3xl"
                    style={{ backgroundColor: project.color }}
                  />
                  <span
                    className="relative w-max rounded-full px-3 py-1 text-xs font-bold tracking-wider"
                    style={{ backgroundColor: project.color }}
                  >
                    CASE STUDY
                  </span>
                  <div className="relative">
                    <p className="mb-2 text-sm text-[#b0b2c3]">Featured project</p>
                    <h3 className="text-3xl font-bold text-white sm:text-4xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-base font-medium" style={{ color: project.color }}>
                      {project.subtitle}
                    </p>
                  </div>
                  <div className="relative flex gap-2">
                    {[0, 1, 2].map((dot) => (
                      <span
                        key={dot}
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: project.color, opacity: 1 - dot * 0.2 }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Project Details - Right or Left based on index */}
            <div className={`w-full sm:w-1/2 flex flex-col ${isEven ? "items-center sm:items-start text-center sm:text-left" : "order-2 sm:order-1 items-center sm:items-end text-center sm:text-right"}`}>
              <h3
                className="font-bold text-2xl sm:text-3xl md:text-4xl mb-1"
                style={{ color: project.color }}
              >
                {project.title}
              </h3>
              <span
                className="text-base md:text-lg font-medium mb-3"
                style={{ color: project.color }}
              >
                ({project.subtitle})
              </span>
              <p className="text-justify text-sm sm:text-base leading-relaxed text-[#b0b2c3] w-full">
                {project.description}
              </p>

              {/* Technologies */}
              <ul className={`flex flex-wrap gap-2 mt-4 justify-center ${isEven ? "sm:justify-start" : "sm:justify-end"}`}>
                {project.technologies.map((tech, techIndex) => (
                  <li
                    key={techIndex}
                    className="border rounded-full border-[#999] px-3 py-1 text-xs sm:text-sm hover:border-white transition-colors duration-200"
                  >
                    #{tech.toLowerCase().replace(/\./g, "")}
                  </li>
                ))}
              </ul>

              {/* GitHub Button */}
              {project.githubUrl && (
                <div className="mt-6">
                  <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <button
                    className="border px-6 py-2 rounded-full hover:text-black transition-all duration-300 font-medium text-sm sm:text-base"
                    style={{
                        borderColor: "#999",
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = project.color;
                        e.currentTarget.style.borderColor = project.color;
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                        e.currentTarget.style.borderColor = "#999";
                    }}
                    >
                    Github Repo
                    </button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </section>
  );
}
