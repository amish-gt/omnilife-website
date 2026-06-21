import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { blogPosts } from "@/data/blog";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingButtons from "@/components/layout/FloatingButtons";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: post.title,
    description: `${post.category} — ${post.title}. Read on the OmniLife blog.`,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) notFound();

  return (
    <main className="bg-black min-h-screen">
      <Navbar />

      <article className="pt-32 pb-24 px-6 max-w-3xl mx-auto">
        <Link
          href="/#blog"
          className="inline-flex items-center gap-2 text-purple-400 text-sm font-semibold mb-8 hover:text-purple-300 transition-colors"
        >
          <ArrowLeft size={16} /> Back to Blog
        </Link>

        <div
          className="h-56 rounded-2xl flex items-center justify-center text-7xl mb-8"
          style={{ background: post.gradient }}
        >
          {post.emoji}
        </div>

        <p className="text-purple-400 text-xs font-bold tracking-widest uppercase mb-3">
          {post.category}
        </p>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4">
          {post.title}
        </h1>
        <div className="flex items-center gap-3 text-gray-500 text-sm mb-10">
          <span>{post.date}</span>
          <span className="flex items-center gap-1 text-cyan-400">
            <Clock size={14} /> {post.readTime}
          </span>
        </div>

        <div className="bg-[#0d0d1a] border border-white/10 rounded-2xl p-8 text-gray-400 leading-relaxed">
          <p className="text-white font-semibold mb-3">
            🚧 This article is coming soon!
          </p>
          <p>
            We&apos;re currently writing this piece. In the meantime, feel
            free to{" "}
            <Link href="/#contact" className="text-purple-400 hover:text-purple-300 underline">
              get in touch
            </Link>{" "}
            if you&apos;d like to discuss this topic directly, or check out
            our other articles on the blog.
          </p>
        </div>
      </article>

      <Footer />
      <FloatingButtons />
    </main>
  );
}