"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  const scrollTo = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative py-24 px-6 bg-black overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[300px] bg-gradient-to-r from-purple-600/30 to-cyan-400/30 blur-3xl rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-3xl mx-auto text-center"
      >
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-5">
          Ready to Build Something{" "}
          <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
            Extraordinary?
          </span>
        </h2>
        <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
          Let&apos;s turn your idea into a powerful digital ecosystem built
          for growth.
        </p>
        <button
          onClick={() => scrollTo("#contact")}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-cyan-400 text-white font-bold px-8 py-4 rounded-xl hover:-translate-y-1 hover:shadow-2xl hover:shadow-purple-600/40 transition-all"
        >
          Start Your Project <ArrowRight size={18} />
        </button>
      </motion.div>
    </section>
  );
}