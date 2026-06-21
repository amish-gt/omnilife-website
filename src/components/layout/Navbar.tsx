"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { navLinks } from "@/data/navigation";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  // Add a background blur once the user scrolls down
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Highlight the nav link of the section currently in view.
      // Instead of taking the first match, find the section whose top
      // edge is closest to (but above) the navbar reference line.
      const sections = navLinks.map((l) => l.href.replace("#", ""));
      const referenceLine = 120;

      let current = sections[0];
      let smallestDistance = Infinity;

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          const distance = referenceLine - rect.top;
          // Section has reached or passed the reference line, and is the
          // closest one to it so far
          if (distance >= 0 && distance < smallestDistance) {
            smallestDistance = distance;
            current = id;
          }
        }
      }

      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // run once on mount too
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 w-full z-50 px-6 py-4 flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? "bg-black/80 backdrop-blur-xl border-b border-white/10"
            : "bg-transparent"
        }`}
      >
        {/* Logo */}
        <div
          className="flex items-center gap-2 font-extrabold text-lg cursor-pointer"
          onClick={() => handleNavClick("#hero")}
        >
          <Image
            src="/logo.png"
            alt="OmniLife logo"
            width={36}
            height={36}
            className="w-9 h-9 object-contain"
            priority
          />
          <span className="text-white">OmniLife</span>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNavClick(link.href)}
                className={`text-sm font-medium transition-colors relative pb-1 ${
                  activeSection === link.href.replace("#", "")
                    ? "text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {link.label}
                {activeSection === link.href.replace("#", "") && (
                  <motion.span
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-600 to-cyan-400 rounded-full"
                  />
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          onClick={() => handleNavClick("#contact")}
          className="hidden md:inline-block bg-gradient-to-r from-purple-600 to-cyan-400 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:opacity-85 transition-opacity"
        >
          Get Started
        </button>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[65px] left-0 w-full bg-black/95 backdrop-blur-xl border-b border-white/10 z-40 overflow-hidden md:hidden"
          >
            <div className="px-6 py-4">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="block w-full text-left py-3 text-gray-300 hover:text-white border-b border-white/10 text-base"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}