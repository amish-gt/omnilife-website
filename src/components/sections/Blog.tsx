"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Clock } from "lucide-react";
import { blogPosts } from "@/data/blog";

export default function Blog() {
  return (
    <section id="blog" className="py-24 px-6 bg-black">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-xl mx-auto mb-14"
        >
          <p className="text-purple-400 text-sm font-bold tracking-widest uppercase mb-3">
            Insights
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            From the{" "}
            <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
              OmniLife Blog
            </span>
          </h2>
          <p className="text-gray-400 text-[15px] leading-relaxed">
            Thoughts on technology, entrepreneurship, and building the future.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {blogPosts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
            >
              <Link
                href={`/blog/${post.slug}`}
                className="block bg-[#0d0d1a] border border-white/10 rounded-2xl overflow-hidden cursor-pointer hover:border-purple-500 transition-all"
              >
                <div
                  className="h-36 flex items-center justify-center text-5xl"
                  style={{ background: post.gradient }}
                >
                  {post.emoji}
                </div>
                <div className="p-5">
                  <p className="text-purple-400 text-xs font-bold tracking-widest uppercase mb-2">
                    {post.category}
                  </p>
                  <h3 className="text-white font-bold text-[15px] leading-snug mb-3">
                    {post.title}
                  </h3>
                  <div className="flex items-center gap-3 text-gray-500 text-xs">
                    <span>{post.date}</span>
                    <span className="flex items-center gap-1 text-cyan-400">
                      <Clock size={12} /> {post.readTime}
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}