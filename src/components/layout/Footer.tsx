"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { FaXTwitter, FaGithub, FaLinkedinIn, FaInstagram } from "react-icons/fa6";
import Image from "next/image";

const serviceLinks = [
  "Website Development",
  "Mobile Apps",
  "Custom Software",
  "AI Solutions",
  "UI/UX Design",
  "Cloud Hosting",
];

const companyLinks = [
  { label: "About Us", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Our Process", href: "#process" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    // 🔧 Hook this up to your newsletter provider (Mailchimp, ConvertKit, etc.)
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="bg-[#0f0f1a] border-t border-white/10 pt-16 pb-8 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-[2fr_1fr_1fr_1.2fr] gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 font-extrabold text-lg mb-4">
              <Image
                src="/logo.png"
                alt="OmniLife logo"
                width={32}
                height={32}
                className="w-8 h-8 object-contain"
              />
              <span className="text-white">OmniLife</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-5">
              Universal Software. Infinite Scale. Building integrated
              ecosystems that simplify life and empower businesses worldwide.
            </p>
            <div className="flex gap-3">
              {[FaXTwitter, FaGithub, FaLinkedinIn, FaInstagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-[#0d0d1a] border border-white/10 flex items-center justify-center hover:border-purple-500 hover:-translate-y-0.5 transition-all"
                >
                  <Icon size={15} className="text-gray-300" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4">Services</h4>
            <ul className="flex flex-col gap-2.5">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => scrollTo("#services")}
                    className="text-gray-400 text-sm hover:text-white transition-colors text-left"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4">Company</h4>
            <ul className="flex flex-col gap-2.5">
              {companyLinks.map((c) => (
                <li key={c.href}>
                  <button
                    onClick={() => scrollTo(c.href)}
                    className="text-gray-400 text-sm hover:text-white transition-colors text-left"
                  >
                    {c.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4">Newsletter</h4>
            <p className="text-gray-400 text-sm leading-relaxed mb-3">
              Stay updated with our latest insights and project launches.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 bg-[#0d0d1a] border border-white/10 text-white text-sm rounded-lg px-3 py-2.5 outline-none focus:border-purple-500 transition-colors"
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-purple-600 to-cyan-400 text-white rounded-lg px-3 py-2.5 hover:opacity-85 transition-opacity"
                aria-label="Subscribe"
              >
                <ArrowRight size={16} />
              </button>
            </form>
            {subscribed && (
              <p className="text-cyan-300 text-xs mt-2">✅ Subscribed! Thank you.</p>
            )}

            <div className="mt-6">
              <h4 className="text-white font-bold text-sm mb-2">Location</h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                🇰🇪 Nairobi, Kenya
                <br />
                omnilife.dev
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} OmniLife. All rights reserved. Built
            with ❤️ in Nairobi.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 text-sm hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-500 text-sm hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-gray-500 text-sm hover:text-white transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}