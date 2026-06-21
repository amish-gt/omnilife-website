"use client";

import { useState, useEffect } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const WHATSAPP_NUMBER = "254795856318"; // international format, no + or leading 0

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-24 right-6 w-11 h-11 rounded-xl bg-gradient-to-br from-purple-600 to-cyan-400 flex items-center justify-center text-white shadow-lg shadow-purple-600/40 hover:-translate-y-1 transition-transform z-50"
            aria-label="Back to top"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>

      <motion.a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        animate={{
          boxShadow: [
            "0 4px 20px rgba(37,211,102,0.4)",
            "0 4px 40px rgba(37,211,102,0.7)",
            "0 4px 20px rgba(37,211,102,0.4)",
          ],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-6 right-6 w-13 h-13 rounded-full bg-[#25d366] flex items-center justify-center z-50"
        style={{ width: 52, height: 52 }}
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={24} className="text-white" fill="white" />
      </motion.a>
    </>
  );
}