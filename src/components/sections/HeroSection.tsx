"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "../ui-custom/ArrowIcon";
import { SocialSidebar } from "../ui-custom/SocialSidebar";

export function HeroSection() {
  return (
    <div className="flex items-center -mt-10 relative mx-auto">
      <div className="flex justify-between items-center w-full">
        {/* Left Content */}
        <div className="w-full px-4 mx-auto">
          {/* Background Logo Watermark */}
          <Image
            src="/assets/logo/f14.png"
            alt=""
            width={650}
            height={650}
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[400px] md:w-[550px] opacity-40"
            priority
          />

          {/* Main Content */}
          <div className="relative ml-4 md:ml-12 z-100">
            <h1 
              className="pointer-events-none text-3xl md:text-5xl mr-12"
              style={{ fontFamily: 'var(--font-spartan)' }}
            >
              Faysal Ahmad
            </h1>
            <p 
              className="pointer-events-none italic my-4 md:my-8"
              style={{ fontFamily: 'var(--font-merriweather)' }}
            >
              MERN Stack Developer
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link href="/assets/FaysalAhmad.pdf" download>
                <button className="bg-[#4595eb] py-2 px-5 rounded font-extrabold bg-linear-to-l from-[#1595b6] to-[#1f2667e6] hover:scale-110 ease-in-out duration-100 transition-transform">
                  Download CV
                </button>
              </Link>

              <Link href="#aboutMe">
                <button className="bg-[#4595eb] py-2 px-5 rounded font-extrabold bg-linear-to-l from-[#1595b6] to-[#1f2667e6] relative hover:scale-110 ease-in-out duration-100 group transition-transform">
                  About Me
                  <ArrowIcon className="absolute top-1/2 -translate-y-1/2 -right-7 group-hover:-right-8 ease-in-out duration-100 transition-all" />
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="z-50 hidden lg:block">
          <Image
            src="/faysalHeroImage.png"
            alt="Faysal Ahmad"
            width={900}
            height={900}
            className="w-[650px] xl:w-[850px]"
            priority
          />
        </div>
      </div>

      {/* Social Sidebar */}
      <SocialSidebar />
    </div>
  );
}
