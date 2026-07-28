"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Hobbies", href: "#hobbies" },
  { name: "Blog", href: "#blog" },
  { name: "Ideas", href: "#ideas" },
  { name: "Contact", href: "#contact" },
];

export default function GlassNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSegment, setActiveSegment] = useState("Home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300",
        scrolled ? "w-[90%] md:w-[70%] lg:w-[50%]" : "w-[95%] md:w-[85%]"
      )}
    >
      <nav className="glass-card px-6 py-4 flex items-center justify-between mx-auto">
        {/* Logo */}
        <Link
          href="#home"
          className="text-white font-bold font-display text-xl tracking-tighter hover:opacity-80 transition-opacity"
        >
          PRIYANSH.AI
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center space-x-1 relative">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setActiveSegment(link.name)}
              className="relative px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              {activeSegment === link.name && (
                <motion.div
                  layoutId="active-nav-bg"
                  className="absolute inset-0 bg-white/10 rounded-full"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">{link.name}</span>
            </Link>
          ))}
        </div>

        {/* Action Button */}
        <div className="flex items-center gap-4">
          <Link
            href="#contact"
            className="hidden sm:block text-sm font-medium px-5 py-2 rounded-full bg-white text-black hover:bg-gray-200 transition-colors"
          >
            Let's Talk
          </Link>

          {/* Mobile Menu Toggle (Placeholder) */}
          <button className="block md:hidden text-white p-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
          </button>
        </div>
      </nav>
    </motion.header>
  );
}