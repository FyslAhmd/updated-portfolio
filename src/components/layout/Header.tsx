"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export function Header() {
  return (
    <header className="pointer-events-none flex items-center justify-between w-full px-4 sm:px-6 md:px-8 mt-4 mx-auto z-100">
      <Image 
        src="/assets/logo/f11.png" 
        alt="Logo" 
        width={64} 
        height={64}
        className="w-12 sm:w-14 md:w-16"
      />
      <div className="flex gap-3 sm:gap-4 pointer-events-auto">
        <Link href="tel:+8801615553632" aria-label="Call phone">
          <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
        </Link>
        <Link
          href="https://wa.me/+8801615553632?text=Hi, How are you?"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
        >
          <FaWhatsapp className="w-5 h-5 sm:w-6 sm:h-6" />
        </Link>
      </div>
    </header>
  );
}
