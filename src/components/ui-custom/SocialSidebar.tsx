"use client";

import Link from "next/link";
import { FaLinkedin, FaXTwitter, FaInstagram, FaGithub } from "react-icons/fa6";
import { Mail } from "lucide-react";

export function SocialSidebar() {
  return (
    <div className="absolute right-2 sm:right-4 lg:right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center">
      <ul className="space-y-4 sm:space-y-6 text-[#b0b2c3]">
        <li>
          <Link
            href="https://www.linkedin.com/in/faysal-ahmad-patwary/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin className="w-5 h-5 sm:w-6 sm:h-6 hover:text-white transition-colors duration-200" />
          </Link>
        </li>
        <li>
          <Link
            href="mailto:info.faysal.32@gmail.com?subject=Hello%20Faysal&body=I%20wanted%20to%20reach%20out%20to%20you."
            aria-label="Email"
          >
            <Mail className="w-5 h-5 sm:w-6 sm:h-6 hover:text-white transition-colors duration-200" />
          </Link>
        </li>
        <li>
          <Link
            href="https://github.com/FyslAhmd"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-300 rounded-full hover:bg-white transition-colors duration-200 text-black" />
          </Link>
        </li>
        <li>
          <Link
            href="https://x.com/FaysalAhmed443"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter/X"
          >
            <FaXTwitter className="w-5 h-5 sm:w-6 sm:h-6 hover:text-white transition-colors duration-200" />
          </Link>
        </li>
        <li>
          <Link
            href="https://www.instagram.com/faysal.tff/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <FaInstagram className="w-5 h-5 sm:w-6 sm:h-6 hover:text-white transition-colors duration-200" />
          </Link>
        </li>
      </ul>
    </div>
  );
}
