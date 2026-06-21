"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Clock, Layers, HeartHandshake } from "lucide-react";

const trustPoints = [
  {
    icon: HeartHandshake,
    value: "100%",
    label: "Customer Commitment",
    desc: "Every project gets our full attention and care, from first call to final launch.",
  },
  {
    icon: Clock,
    value: "24/7",
    label: "Response Availability",
    desc: "We reply within hours, not days — via email or WhatsApp.",
  },
  {
    icon: Layers,
    value: "Modern",
    label: "Technology Stack",
    desc: "Built on the same tools trusted by today's leading tech companies.",
  },
  {
    icon: ShieldCheck,
    value: "Transparent",
    label: "Honest Process",
    desc: "Clear timelines, clear pricing, and clear communication — no surprises.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 bg-[#0a0a12]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14 max-w-2xl mx-auto"
        >
          <p className="text-purple-400 text-sm font-bold tracking-widest uppercase mb-3">
            Why Work With Us
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Built On{" "}
            <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
              Trust, Not Promises
            </span>
          </h2>
          <p className="text-gray-400 text-[15px] leading-relaxed">
            We&apos;re a growing studio — here&apos;s what every client can
            count on while we build our track record together.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {trustPoints.map((point, i) => (
            <motion.div
              key={point.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="bg-[#0d0d1a] border border-white/10 rounded-2xl p-6 text-center hover:border-purple-500 transition-colors"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-purple-600/15 flex items-center justify-center mb-4">
                <point.icon className="text-purple-400" size={22} />
              </div>
              <div className="text-2xl font-black bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent mb-1">
                {point.value}
              </div>
              <div className="text-white font-bold text-sm mb-2">
                {point.label}
              </div>
              <p className="text-gray-500 text-xs leading-relaxed">
                {point.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}