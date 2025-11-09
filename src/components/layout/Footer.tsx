"use client";

import Image from "next/image";
import Link from "next/link";
import { FaLinkedin, FaXTwitter, FaInstagram, FaGithub } from "react-icons/fa6";
import { Mail } from "lucide-react";

export function Footer() {
  const socialLinks = [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/faysalahmedpatwary/",
      icon: FaLinkedin,
      className: "w-5 hover:text-white",
    },
    {
      name: "X (Twitter)",
      url: "https://x.com/FaysalAhmed443",
      icon: FaXTwitter,
      className: "w-5 hover:text-white",
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/faysal.tff/",
      icon: FaInstagram,
      className: "w-5 hover:text-white",
    },
    {
      name: "Email",
      url: "mailto:info.faysal.32@gmail.com?subject=Hello%20Faysal&body=I%20wanted%20to%20reach%20out%20to%20you.",
      icon: Mail,
      className: "w-5 hover:text-white",
      isLucide: true,
    },
    {
      name: "GitHub",
      url: "https://github.com/FyslAhmd",
      icon: FaGithub,
      className: "bg-gray-300 w-7 rounded-full hover:bg-white",
      isGithub: true,
    },
  ];

  return (
    <footer className="flex flex-col items-center pb-10 max-w-7xl mx-auto">
      <p className="text-xs text-gray-300">Faysal Ahmad © 2025</p>
      <div className="black-logo my-4">
        <Image
          src="/assets/logo/f12.png"
          alt="Logo"
          width={48}
          height={48}
          className="w-12"
        />
      </div>
      <ul className="mx-auto flex items-center justify-center gap-6 text-[#b0b2c3]">
        {socialLinks.map((link) => {
          const Icon = link.icon;
          return (
            <li key={link.name}>
              <Link
                href={link.url}
                target={link.url.startsWith("mailto") ? "_self" : "_blank"}
                aria-label={link.name}
              >
                {link.isGithub ? (
                  <Icon className={link.className} />
                ) : (
                  <Icon className={link.className} />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </footer>
  );
}
