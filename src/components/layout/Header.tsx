"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export function Header() {
  return (
    <header className="pointer-events-none flex items-center justify-between w-full px-4 mt-4 mx-auto z-100">
      <Image 
        src="/assets/logo/f11.png" 
        alt="Logo" 
        width={64} 
        height={64}
        className="w-16"
      />
      <div className="flex gap-4 pointer-events-auto">
        <Link href="tel:+8801615553632" aria-label="Call phone">
          <Phone className="w-6 h-6" />
        </Link>
        <Link
          href="https://wa.me/+8801615553632?text=Hi, How are you?"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
        >
          <FaWhatsapp className="w-6 h-6" />
        </Link>
      </div>
    </header>
  );
}
