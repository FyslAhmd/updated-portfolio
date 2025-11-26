"use client";

import { experiences } from "@/data/experience";
import { Briefcase, MapPin, Calendar, ExternalLink } from "lucide-react";
import Link from "next/link";

export function ExperienceSection() {
  return (
    <section id="experience" className="max-w-7xl mx-auto px-4 py-16">
      {/* Section Title */}
      <h2
        className="text-3xl sm:text-[40px] bg-[#111] relative z-10 font-bold px-4 py-2 w-max mx-auto text-center text-[#1788ae] sm:border-b-2 border-[#1788ae] mb-12"
        style={{ fontFamily: "var(--font-spartan)" }}
      >
        Work Experience
      </h2>

      {/* Experience List */}
      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <div
            key={exp.id}
            className="group relative bg-linear-to-br from-[#191919] to-[#111] rounded-xl p-8 border border-[#333] hover:border-[#1788ae] transition-all duration-300 hover:shadow-[0_0_30px_rgba(23,136,174,0.3)] hover:scale-[1.02]"
          >
            {/* Card Number Badge */}
            <div className="absolute -top-4 -left-4 w-12 h-12 bg-[#1788ae] rounded-full flex items-center justify-center text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
              {index + 1}
            </div>

            {/* Header Section */}
            <div className="mb-6">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-[#47afa1] transition-colors duration-300">
                    {exp.position}
                  </h3>
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-[#1788ae]" />
                    <p className="text-lg text-[#47afa1] font-semibold">
                      {exp.company}
                    </p>
                  </div>
                </div>
                {exp.companyUrl && (
                  <Link
                    href={exp.companyUrl}
                    target="_blank"
                    className="mt-1 p-2 bg-[#222] rounded-lg hover:bg-[#1788ae] transition-all duration-300 group/link"
                  >
                    <ExternalLink className="w-5 h-5 text-[#47afa1] group-hover/link:text-white transition-colors" />
                  </Link>
                )}
              </div>

              {/* Date and Location Bar */}
              <div className="flex flex-wrap gap-4 text-sm text-[#b0b2c3] bg-[#0d0d0d] rounded-lg p-3 border border-[#222]">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#459bd5]" />
                  <span className="font-medium">
                    {exp.startDate} - {exp.endDate}
                  </span>
                  <span className="px-2 py-0.5 bg-[#1788ae] text-white rounded text-xs font-semibold">
                    {exp.duration}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#fc815c]" />
                  <span>{exp.location}</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-[#e0e0e0] text-sm leading-relaxed mb-6 text-justify">
              {exp.description}
            </p>

            {/* Divider */}
            <div className="h-px bg-linear-to-r from-transparent via-[#1788ae] to-transparent mb-6"></div>

            {/* Responsibilities Grid */}
            <div className="mb-6">
              <h4 className="text-xs font-bold text-[#47afa1] mb-3 uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 bg-[#47afa1] rounded-full"></span>
                Key Responsibilities
              </h4>
              <ul className="grid gap-2">
                {exp.responsibilities.slice(0, 4).map((responsibility, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-[#b0b2c3] flex items-start gap-2 pl-4 border-l-2 border-[#333] hover:border-[#1788ae] transition-colors"
                  >
                    <span className="text-[#1788ae] font-bold">•</span>
                    <span className="flex-1">{responsibility}</span>
                  </li>
                ))}
                {exp.responsibilities.length > 4 && (
                  <li className="text-xs text-[#47afa1] italic pl-6">
                    +{exp.responsibilities.length - 4} more responsibilities...
                  </li>
                )}
              </ul>
            </div>

            {/* Technologies */}
            <div>
              <h4 className="text-xs font-bold text-[#47afa1] mb-3 uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 bg-[#47afa1] rounded-full"></span>
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 bg-[#0d0d0d] border border-[#1788ae] rounded-md text-xs text-[#1788ae] font-semibold hover:bg-[#1788ae] hover:text-white hover:scale-105 transition-all duration-200 cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Accent Line */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-[#1788ae] via-[#47afa1] to-[#459bd5] rounded-b-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        ))}
      </div>
    </section>
  );
}
