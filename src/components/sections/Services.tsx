"use client";

import { motion } from "framer-motion";
import { services } from "@/data/services";

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-black">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-xl mx-auto mb-14"
        >
          <p className="text-purple-400 text-sm font-bold tracking-widest uppercase mb-3">
            What We Do
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Services That{" "}
            <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
              Scale With You
            </span>
          </h2>
          <p className="text-gray-400 text-[15px] leading-relaxed">
            From your first website to a full enterprise ecosystem — we build
            software that grows as you grow.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative bg-[#0d0d1a] border border-white/10 rounded-2xl p-8 overflow-hidden transition-colors hover:border-transparent hover:shadow-2xl hover:shadow-purple-600/20"
            >
              {/* Hover gradient wash */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-cyan-400 opacity-0 group-hover:opacity-[0.07] transition-opacity duration-300" />

              <motion.span
                className="text-4xl mb-4 block w-fit"
                whileHover={{ scale: 1.15, rotate: -5 }}
                transition={{ duration: 0.2 }}
              >
                {service.icon}
              </motion.span>

              <h3 className="text-white font-extrabold text-lg mb-2">
                {service.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                {service.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-purple-600/15 text-purple-300 text-xs font-semibold px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}