"use client";

import { motion } from "framer-motion";
import { Rocket, Code2, Package, Store, Leaf, Building2 } from "lucide-react";
import { projects } from "@/data/projects";

const icons: Record<string, React.ElementType> = {
  "omnilife-app": Leaf,
  "pl-legacy": Building2,
  "inventory-system": Package,
  "pos-erp": Store,
};

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 px-6 bg-[#0a0a12]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-purple-400 text-sm font-bold tracking-widest uppercase mb-3">
            Our Work
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Projects That{" "}
            <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
              Speak for Themselves
            </span>
          </h2>
          <p className="text-gray-400 text-[15px] leading-relaxed max-w-xl mb-12">
            A growing portfolio of software ecosystems, built with purpose and
            precision.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => {
            const Icon = icons[project.id] ?? Rocket;
            const isComingSoon = project.status === "coming-soon";

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className={`bg-[#0d0d1a] border rounded-3xl overflow-hidden transition-all ${
                  isComingSoon
                    ? "border-dashed border-white/15 opacity-70"
                    : "border-white/10 hover:border-purple-500 hover:shadow-2xl hover:shadow-purple-600/20"
                }`}
              >
                {/* Image / gradient header */}
                <div
                  className="h-44 flex items-center justify-center relative"
                  style={{ background: project.gradient }}
                >
                  <Icon className="text-white/90" size={56} strokeWidth={1.5} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d1a] via-transparent to-transparent" />
                </div>

                <div className="p-6">
                  {isComingSoon && (
                    <span className="inline-block bg-cyan-400/15 text-cyan-300 text-xs font-bold px-3 py-1 rounded-full mb-2">
                      Coming Soon
                    </span>
                  )}
                  <h3 className="text-white font-extrabold text-lg mb-2">
                    {project.name}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-purple-600/15 text-purple-300 text-xs font-semibold px-2.5 py-1 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {!isComingSoon && (
                    <div className="flex gap-3">
                      <a
                        href={project.demoUrl}
                        className="flex-1 flex items-center justify-center gap-1.5 bg-gradient-to-r from-purple-600 to-cyan-400 text-white text-sm font-semibold py-2.5 rounded-lg hover:opacity-85 transition-opacity"
                      >
                        <Rocket size={14} /> Live Demo
                      </a>
                      <a
                        href={project.githubUrl}
                        className="flex-1 flex items-center justify-center gap-1.5 border border-white/15 text-gray-300 text-sm font-semibold py-2.5 rounded-lg hover:border-purple-500 hover:text-white transition-colors"
                      >
                        <Code2 size={14} /> GitHub
                      </a>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}