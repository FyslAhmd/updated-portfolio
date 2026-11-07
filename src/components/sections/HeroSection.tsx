"use client";

import Image from "next/image";
import { ArrowIcon } from "../ui-custom/ArrowIcon";
import { SocialSidebar } from "../ui-custom/SocialSidebar";

export function HeroSection() {
  return (
    <div className="flex flex-col lg:flex-row items-center justify-between relative w-full max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 py-12 lg:py-0 min-h-auto lg:min-h-[calc(100vh-250px)]">
      
      {/* Background Logo Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
         <Image
            src="/assets/logo/f14.png"
            alt=""
            width={650}
            height={650}
            className="w-[300px] sm:w-[450px] lg:w-[600px] opacity-30"
            priority
          />
      </div>

      {/* Left Content */}
      <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left z-10 mb-12 lg:mb-0">
          <h1 
            className="pointer-events-none text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 leading-tight"
            style={{ fontFamily: 'var(--font-spartan)' }}
          >
            Faysal Ahmad Patwary
          </h1>
          <p 
            className="pointer-events-none italic text-lg sm:text-xl text-[#b0b2c3] mb-3"
            style={{ fontFamily: 'var(--font-merriweather)' }}
          >
            Full-Stack Developer &amp; Team Lead
          </p>

          <p className="max-w-xl text-sm leading-relaxed text-[#b0b2c3] sm:text-base lg:text-lg mb-5">
            I lead teams and build reliable, scalable web applications across
            SaaS, eCommerce, AI, and IoT.
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-8 text-xs sm:text-sm">
            <span className="rounded-full border border-[#1788ae] px-3 py-1.5 text-[#47afa1]">
              25+ web applications delivered
            </span>
            <span className="rounded-full border border-[#1788ae] px-3 py-1.5 text-[#47afa1]">
              React · Next.js · Node.js · NestJS
            </span>
          </div>

          <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <a
                href="/assets/Fullstack%20Developer.pdf"
                download="Faysal-Ahmad-Patwary-CV.pdf"
                className="bg-[#4595eb] py-3 px-8 rounded font-extrabold bg-linear-to-l from-[#1595b6] to-[#1f2667e6] hover:scale-105 transition-transform duration-200 shadow-lg"
              >
                Download CV
              </a>

              <a
                href="https://www.linkedin.com/in/faysal-ahmad-patwary/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#4595eb] py-3 px-8 rounded font-extrabold bg-linear-to-l from-[#1595b6] to-[#1f2667e6] relative hover:scale-105 transition-transform duration-200 group shadow-lg"
              >
                View LinkedIn
                <ArrowIcon className="hidden sm:block absolute top-1/2 -translate-y-1/2 -right-7 group-hover:-right-8 transition-all duration-200" />
              </a>
          </div>
      </div>

      {/* Right Image */}
      <div className="w-full lg:w-1/2 flex justify-center lg:justify-end z-10">
          <Image
            src="/hero.png"
            alt="Faysal Ahmad"
            width={900}
            height={900}
            className="w-[280px] sm:w-[400px] lg:w-[600px] xl:w-[750px] object-contain drop-shadow-2xl"
            priority
          />
      </div>

      {/* Social Sidebar */}
      <SocialSidebar />
    </div>
  );
}
