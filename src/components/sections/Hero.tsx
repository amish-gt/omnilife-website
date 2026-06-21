"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const phrases = [
  "We build Web Applications.",
  "We build Mobile Apps.",
  "We automate with AI.",
  "We design Experiences.",
  "We scale your Business.",
];

export default function Hero() {
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const currentYear = new Date().getFullYear();

  // Typewriter effect: types out each phrase, pauses, deletes, moves to next
  useEffect(() => {
    const current = phrases[phraseIndex];
    const speed = deleting ? 40 : 80;

    const timeout = setTimeout(() => {
      if (!deleting) {
        if (charIndex < current.length) {
          setText(current.slice(0, charIndex + 1));
          setCharIndex(charIndex + 1);
        } else {
          setTimeout(() => setDeleting(true), 1800);
        }
      } else {
        if (charIndex > 0) {
          setText(current.slice(0, charIndex - 1));
          setCharIndex(charIndex - 1);
        } else {
          setDeleting(false);
          setPhraseIndex((phraseIndex + 1) % phrases.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, phraseIndex]);

  const scrollTo = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-32 pb-16"
    >
      {/* Animated background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(124,58,237,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,.06) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
        <motion.div
          animate={{ y: [0, -30, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 -left-36 w-[500px] h-[500px] rounded-full bg-purple-600/25 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, -30, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute -bottom-24 -right-24 w-[400px] h-[400px] rounded-full bg-cyan-500/20 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, -30, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          className="absolute top-1/3 left-1/2 w-[300px] h-[300px] rounded-full bg-purple-400/15 blur-3xl"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-purple-600/15 border border-purple-600/30 text-purple-300 px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
        >
          <span className="animate-pulse">●</span> Now accepting new clients for {currentYear}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl md:text-6xl font-black leading-[1.1] tracking-tight mb-4 text-white"
        >
          Transforming Ideas Into{" "}
          <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
            Intelligent Digital Experiences
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-base md:text-lg text-gray-500 font-medium tracking-[0.15em] uppercase mb-6"
        >
          Universal Software. Infinite Scale.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="font-mono text-base md:text-lg text-cyan-300 mb-10 h-7"
        >
          {text}
          <span className="animate-pulse">|</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <button
            onClick={() => scrollTo("#services")}
            className="bg-gradient-to-r from-purple-600 to-cyan-400 text-white px-7 py-3 rounded-xl font-bold hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-purple-600/40 transition-all"
          >
            Explore Services
          </button>
          <button
            onClick={() => scrollTo("#portfolio")}
            className="border border-white/15 text-white px-7 py-3 rounded-xl font-semibold hover:border-purple-500 hover:bg-purple-600/10 hover:-translate-y-0.5 transition-all"
          >
            View Portfolio
          </button>
          <button
            onClick={() => scrollTo("#contact")}
            className="border border-cyan-400 text-cyan-300 px-7 py-3 rounded-xl font-semibold hover:-translate-y-0.5 transition-all"
          >
            Contact Us
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 text-xs"
      >
        <span>Scroll to explore</span>
        <ChevronDown size={20} />
      </motion.div>
    </section>
  );
}