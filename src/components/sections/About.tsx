"use client";

import { motion } from "framer-motion";
import { Zap, Gem, Handshake, BookOpen } from "lucide-react";

const values = [
  { icon: Zap, title: "Innovation", desc: "Pushing boundaries with every project" },
  { icon: Gem, title: "Excellence", desc: "Uncompromising quality in everything" },
  { icon: Handshake, title: "Integrity", desc: "Transparent and honest partnerships" },
  { icon: BookOpen, title: "Continuous Learning", desc: "Always evolving, always growing" },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.5 },
};

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-[#0a0a12]">
      <div className="max-w-6xl mx-auto">
        <motion.div {...fadeUp}>
          <p className="text-purple-400 text-sm font-bold tracking-widest uppercase mb-3">
            Our Story
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-12">
            Building Tomorrow&apos;s{" "}
            <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
              Ecosystems Today
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Story + Values */}
          <div>
            <motion.div {...fadeUp} className="text-gray-400 leading-relaxed space-y-4 text-[15px]">
              <p>
                OmniLife was founded with a singular belief: software should
                feel like an extension of life itself — seamless, intelligent,
                and limitless.
              </p>
              <p>
                We&apos;re a technology company building integrated software
                ecosystems that connect every aspect of life and business.
                From sleek websites to powerful AI-driven applications, we
                craft solutions that grow with you.
              </p>
              <p>
                Our name says it all — <strong className="text-white">Omni</strong>{" "}
                (all, everything) + <strong className="text-white">Life</strong>{" "}
                (living, dynamic, evolving). We don&apos;t just build products;
                we build ecosystems.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-4 mt-8">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="bg-[#0d0d1a] border border-white/10 rounded-xl p-5 hover:border-purple-500 hover:-translate-y-1 transition-all"
                >
                  <v.icon className="text-purple-400 mb-2" size={22} />
                  <div className="font-bold text-white text-sm mb-1">{v.title}</div>
                  <div className="text-gray-500 text-xs leading-relaxed">{v.desc}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Mission / Vision / Promise */}
          <div className="flex flex-col gap-6">
            {[
              {
                label: "🎯 Our Mission",
                title: "Why we exist",
                text: "To build integrated software ecosystems that simplify life, empower businesses, and scale without limits.",
              },
              {
                label: "🔭 Our Vision",
                title: "Where we're headed",
                text: "To become a globally trusted technology company creating intelligent ecosystems that connect every aspect of life and business.",
              },
              {
                label: "🌍 Our Promise",
                title: "What you can count on",
                text: "Every project we take on is treated as our own. We don't deliver code — we deliver experiences that make a real difference.",
              },
            ].map((card, i) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative bg-[#0d0d1a] border border-white/10 rounded-2xl p-7 overflow-hidden hover:border-purple-500 hover:-translate-y-1 transition-all"
              >
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-purple-600 to-cyan-400" />
                <p className="text-purple-400 text-xs font-bold tracking-widest uppercase mb-2">
                  {card.label}
                </p>
                <h3 className="text-white font-bold mb-3">{card.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{card.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}