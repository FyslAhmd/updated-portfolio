"use client";

import Link from "next/link";
import { ArrowIcon } from "../ui-custom/ArrowIcon";

export function ScrollToProjects() {
  return (
    <div className="self-center">
      <Link href="#allWorkSection">
        <div className="relative after:content-[''] after:absolute after:w-0.5 after:h-5 after:bg-[#444] after:left-1/2 after:-translate-x-1/2 after:top-[100px]">
          <button className="bg-[#4595eb] py-2 px-5 rounded font-extrabold bg-linear-to-l from-[#1595b6] to-[#1f2667e6] relative hover:scale-110 ease-in-out duration-100 group mb-24 sm:mb-20 transition-transform">
            Latest Works
            <ArrowIcon className="absolute rotate-90 left-1/2 -translate-x-1/2 top-11 group-hover:top-12 ease-in-out duration-100 transition-all" />
          </button>
        </div>
      </Link>
    </div>
  );
}
