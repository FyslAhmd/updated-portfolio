"use client";

import Link from "next/link";
import { FaLinkedin, FaXTwitter, FaInstagram, FaGithub } from "react-icons/fa6";
import { Mail } from "lucide-react";

export function SocialSidebar() {
  return (
    <ul className="ml-auto space-y-6 text-[#b0b2c3] absolute right-8 z-100">
      <li>
        <Link
          href="https://www.linkedin.com/in/faysal-ahmad-patwary/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedin className="w-7 h-7 hover:text-white transition-colors" />
        </Link>
      </li>
            <li>
        <Link
          href="mailto:info.faysal.32@gmail.com?subject=Hello%20Faysal&body=I%20wanted%20to%20reach%20out%20to%20you."
          aria-label="Email"
        >
          <Mail className="w-7 h-7 hover:text-white transition-colors" />
        </Link>
      </li>
      <li>
        <Link
          href="https://github.com/FyslAhmd"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <FaGithub className="w-7 h-7 bg-gray-300 rounded-full hover:bg-white transition-colors" />
        </Link>
      </li>
      <li>
        <Link
          href="https://x.com/FaysalAhmed443"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Twitter/X"
        >
          <FaXTwitter className="w-7 h-7 hover:text-white transition-colors" />
        </Link>
      </li>
      <li>
        <Link
          href="https://www.instagram.com/faysal.tff/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <FaInstagram className="w-7 h-7 hover:text-white transition-colors" />
        </Link>
      </li>
    </ul>
  );
}
