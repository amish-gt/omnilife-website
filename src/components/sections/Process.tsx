"use client";

import { motion } from "framer-motion";
import { processSteps } from "@/data/process";

export default function Process() {
  return (
    <section id="process" className="py-24 px-6 bg-[#0a0a12]">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-xl mx-auto"
        >
          <p className="text-purple-400 text-sm font-bold tracking-widest uppercase mb-3">
            How We Work
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            A Process Built for{" "}
            <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
              Success
            </span>
          </h2>
          <p className="text-gray-400 text-[15px] leading-relaxed">
            Every project follows a battle-tested workflow that delivers on
            time, on budget, and beyond expectations.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-16">
          {/* Center line - desktop only */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2" />
          {/* Left line - mobile only */}
          <div className="md:hidden absolute left-6 top-0 bottom-0 w-px bg-white/10" />

          <div className="space-y-10 md:space-y-14">
            {processSteps.map((step, i) => {
              const isEven = i % 2 === 1;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className={`relative flex items-start md:items-center gap-6 pl-16 md:pl-0 ${
                    isEven ? "md:flex-row-reverse md:text-right" : ""
                  }`}
                >
                  {/* Node */}
                  <div className="absolute left-0 md:left-1/2 top-0 md:top-1/2 md:-translate-y-1/2 md:-translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-cyan-400 flex items-center justify-center font-black text-white text-sm ring-4 ring-[#0a0a12] z-10">
                    {step.number}
                  </div>

                  {/* Spacer for desktop layout balance */}
                  <div className="hidden md:block flex-1" />

                  {/* Card */}
                  <div
                    className={`flex-1 bg-[#0d0d1a] border border-white/10 rounded-2xl p-6 hover:border-purple-500 transition-all ${
                      isEven ? "md:hover:-translate-x-1" : "md:hover:translate-x-1"
                    }`}
                  >
                    <p className="text-purple-400 text-xs font-bold tracking-widest uppercase mb-1">
                      Step {String(step.number).padStart(2, "0")}
                    </p>
                    <h3 className="text-white font-extrabold mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}