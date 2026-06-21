"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import emailjs from "@emailjs/browser";
import { Mail, MessageCircle, Globe, MapPin, Clock, Send } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  subject: z.string().min(1, "Please select a subject"),
  message: z.string().min(10, "Message should be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!;
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!;
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!;

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle"
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setStatus("sending");
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: data.name,
          from_email: data.email,
          subject: data.subject,
          message: data.message,
        },
        EMAILJS_PUBLIC_KEY
      );
      setStatus("success");
      reset();
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 bg-[#0a0a12]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-purple-400 text-sm font-bold tracking-widest uppercase mb-3">
            Let&apos;s Connect
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-12">
            Start Your{" "}
            <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
              Project Today
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-[1fr_1.2fr] gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-5"
          >
            <p className="text-gray-400 text-[15px] leading-relaxed">
              Have a project in mind? We&apos;d love to hear about it. Drop us
              a message and we&apos;ll get back to you within 24 hours.
            </p>

            {[
              { icon: Mail, label: "Email", value: "omnix840@gmail.com" },
              { icon: MessageCircle, label: "WhatsApp", value: "+254 795 856 318" },
              { icon: Globe, label: "Website", value: "omnilife.dev" },
              { icon: MapPin, label: "Location", value: "Nairobi, Kenya 🇰🇪" },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-purple-600/15 flex items-center justify-center flex-shrink-0">
                  <item.icon className="text-purple-400" size={18} />
                </div>
                <div>
                  <div className="text-gray-500 text-xs font-semibold tracking-wide uppercase">
                    {item.label}
                  </div>
                  <div className="text-white font-semibold text-sm">
                    {item.value}
                  </div>
                </div>
              </div>
            ))}

            <div className="bg-[#0d0d1a] border border-white/10 rounded-2xl p-5 mt-2">
              <div className="flex items-center gap-2 text-white font-bold mb-2">
                <Clock size={16} className="text-cyan-400" /> Response Time
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                We typically respond within{" "}
                <strong className="text-cyan-300">2–4 hours</strong> during
                business hours (EAT). For urgent projects, WhatsApp is
                fastest.
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
          >
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-gray-400 tracking-wide">
                    YOUR NAME
                  </label>
                  <input
                    {...register("name")}
                    type="text"
                    placeholder="John Doe"
                    className="bg-[#0d0d1a] border border-white/10 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-600/20 transition-all"
                  />
                  {errors.name && (
                    <span className="text-red-400 text-xs">{errors.name.message}</span>
                  )}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-gray-400 tracking-wide">
                    EMAIL ADDRESS
                  </label>
                  <input
                    {...register("email")}
                    type="email"
                    placeholder="john@example.com"
                    className="bg-[#0d0d1a] border border-white/10 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-600/20 transition-all"
                  />
                  {errors.email && (
                    <span className="text-red-400 text-xs">{errors.email.message}</span>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-gray-400 tracking-wide">
                  SUBJECT
                </label>
                <select
                  {...register("subject")}
                  defaultValue=""
                  className="bg-[#0d0d1a] border border-white/10 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-600/20 transition-all"
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option value="Website Development">Website Development</option>
                  <option value="Mobile App Development">Mobile App Development</option>
                  <option value="Custom Software">Custom Software</option>
                  <option value="AI Solutions">AI Solutions</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                  <option value="Cloud & Hosting">Cloud & Hosting</option>
                  <option value="Other">Other</option>
                </select>
                {errors.subject && (
                  <span className="text-red-400 text-xs">{errors.subject.message}</span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-gray-400 tracking-wide">
                  YOUR MESSAGE
                </label>
                <textarea
                  {...register("message")}
                  rows={5}
                  placeholder="Tell us about your project — the more detail, the better!"
                  className="bg-[#0d0d1a] border border-white/10 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-600/20 transition-all resize-none"
                />
                {errors.message && (
                  <span className="text-red-400 text-xs">{errors.message.message}</span>
                )}
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-cyan-400 text-white font-bold py-3.5 rounded-xl hover:opacity-85 transition-opacity disabled:opacity-50"
              >
                <Send size={16} />
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>

              {status === "success" && (
                <div className="bg-cyan-400/10 border border-cyan-400/40 text-cyan-300 text-sm font-semibold text-center rounded-xl py-3">
                  ✅ Message sent! We&apos;ll be in touch within 24 hours.
                </div>
              )}
              {status === "error" && (
                <div className="bg-red-400/10 border border-red-400/40 text-red-300 text-sm font-semibold text-center rounded-xl py-3">
                  ⚠️ Something went wrong. Please try WhatsApp or email us
                  directly.
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}