"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How long does a typical project take?",
    a: "It depends on scope — a corporate website usually takes 2-4 weeks, while custom software or mobile apps can take 6-12 weeks. During our Discovery call, we'll give you a clear timeline specific to your project.",
  },
  {
    q: "Do you build mobile apps for both Android and iOS?",
    a: "Yes. We build cross-platform mobile apps using React Native, which means a single codebase runs natively on both Android and iOS — saving you time and budget compared to building two separate apps.",
  },
  {
    q: "Do you offer ongoing maintenance after launch?",
    a: "Absolutely. Every project includes a support period after launch, and we offer ongoing maintenance plans for ongoing updates, monitoring, bug fixes, and feature additions as your business grows.",
  },
  {
    q: "Can you redesign or improve an existing website or system?",
    a: "Yes, we regularly take over existing projects — whether that's a redesign, a performance overhaul, adding new features, or migrating outdated systems to modern technology.",
  },
  {
    q: "What's your pricing structure like?",
    a: "Pricing depends on project scope and complexity. We provide a clear, itemized quote after our initial discovery call — no hidden fees, no surprises.",
  },
  {
    q: "Do you work with clients outside Kenya?",
    a: "Yes! We work with clients globally. All communication, planning, and delivery happen remotely via call, email, and WhatsApp, so location is never a barrier.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 px-6 bg-black">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-purple-400 text-sm font-bold tracking-widest uppercase mb-3">
            Got Questions?
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
        </motion.div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="bg-[#0d0d1a] border border-white/10 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-colors"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 text-left px-6 py-5"
                  aria-expanded={isOpen}
                >
                  <span className="text-white font-semibold text-[15px]">
                    {faq.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex-shrink-0 text-purple-400"
                  >
                    <ChevronDown size={18} />
                  </motion.span>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-gray-400 text-sm leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}