"use client";

import { motion } from "framer-motion";
import { technologies } from "@/data/technologies";

export default function Technologies() {
  // Duplicate the list so the marquee can loop seamlessly
  const looped = [...technologies, ...technologies];

  return (
    <section id="technologies" className="py-24 px-6 bg-black overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-xl mx-auto"
        >
          <p className="text-purple-400 text-sm font-bold tracking-widest uppercase mb-3">
            Our Stack
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Built With{" "}
            <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
              Industry-Leading Tech
            </span>
          </h2>
          <p className="text-gray-400 text-[15px] leading-relaxed">
            We use the best tools available to build fast, scalable, and
            maintainable software.
          </p>
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="relative mt-14">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-black to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-black to-transparent z-10" />

        <div className="flex gap-6 animate-marquee w-max">
          {looped.map((tech, i) => (
            <div
              key={`${tech.name}-${i}`}
              className="flex items-center gap-3 bg-[#0d0d1a] border border-white/10 rounded-full px-6 py-3 whitespace-nowrap hover:border-purple-500 hover:-translate-y-1 transition-all"
            >
              <span className="text-xl">{tech.icon}</span>
              <span className="text-white font-bold text-sm">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}