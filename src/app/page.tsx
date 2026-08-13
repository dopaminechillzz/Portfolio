"use client";

import dynamic from "next/dynamic";
import CustomCursor from "@/components/ui/CustomCursor";
import FloatingOrbs from "@/components/ui/FloatingOrbs";
import GlassNavbar from "@/components/layout/GlassNavbar";
import HeroSection from "@/components/sections/HeroSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import HobbiesSection from "@/components/sections/HobbiesSection";
import BlogSection from "@/components/sections/BlogSection";
import IdeasSection from "@/components/sections/IdeasSection";
import RecommendedBlogsSection from "@/components/sections/RecommendedBlogsSection";
import SkillsUniverse3D from "@/components/sections/SkillsUniverse3D";
import { playClickSound } from "@/lib/audio";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaSlack, FaMedium } from "react-icons/fa";
import { motion } from "framer-motion";

const PhysicsPlayground = dynamic(
  () => import("@/components/sections/PhysicsPlayground"),
  { ssr: false }
);

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[var(--color-background-primary)] selection:bg-[var(--color-accent-blue)] selection:text-white">
      <FloatingOrbs />
      <CustomCursor />
      <GlassNavbar />

      <HeroSection />

      <div className="section-divider" />

      <section id="about" className="py-32 w-full flex flex-col items-center justify-center relative z-10 bg-[var(--color-background-primary)]">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Story/Stats */}
            <div>
              <motion.h2
                className="heading-display text-4xl md:text-5xl mb-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                Redefining Data.
              </motion.h2>
              <motion.p
                className="text-lg text-[var(--color-text-secondary)] mb-8 leading-relaxed"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              >
                I am Priyansh Pal, a multidisciplinary engineer operating at the intersection of Data Science, Machine Learning, and Generative AI.
                My focus isn't just on writing code, but on building autonomous Agentic AI systems that scale business logic
                and uncover profound insights from raw data.
              </motion.p>

              <motion.div
                className="grid grid-cols-2 gap-6 pt-6 border-t border-white/10"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              >
                <div>
                  <h4 className="text-4xl text-[var(--color-accent-blue)] font-display font-bold">20+</h4>
                  <p className="text-sm text-gray-400 mt-2">Projects Completed</p>
                </div>
                <div>
                  <h4 className="text-4xl text-white font-display font-bold">10+</h4>
                  <p className="text-sm text-gray-400 mt-2">AI Agents Built</p>
                </div>
              </motion.div>
            </div>

            {/* Generative art portrait - restored layout with drifting gradients */}
            <motion.div
              className="w-full aspect-[4/5] glass-card rounded-3xl overflow-hidden relative group"
              data-cursor-interactive
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            >
              {/* Light Yagami background portrait */}
              <img
                src="/light-yagami.jpg"
                alt="Light Yagami"
                className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-90 transition-opacity duration-700 ease-out"
              />

              {/* Drifting gradient blobs */}
              <div
                className="absolute w-72 h-72 rounded-full filter blur-[85px] bg-[var(--color-accent-blue)]/10 -top-12 -left-12 opacity-50"
                style={{ animation: "blob-drift-1 18s ease-in-out infinite" }}
              />
              <div
                className="absolute w-80 h-80 rounded-full filter blur-[95px] bg-[var(--color-accent-purple)]/15 -bottom-16 -right-16 opacity-40"
                style={{ animation: "blob-drift-2 22s ease-in-out infinite" }}
              />
              <div
                className="absolute w-60 h-60 rounded-full filter blur-[75px] bg-white/5 top-1/4 left-1/4 opacity-30"
                style={{ animation: "blob-drift-3 15s ease-in-out infinite" }}
              />
              {/* Dark gradient overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-background-primary)] via-[var(--color-background-primary)]/20 to-transparent opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />

              {/* Overlay Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-end p-10 text-center z-10 transition-all duration-500 group-hover:scale-[1.02]">
                <h3 className="text-2xl font-display font-medium text-white mb-2 filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                  Priyansh Pal
                </h3>
                <p className="text-sm font-mono text-[var(--color-text-secondary)] filter drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
                  Engineer & Researcher
                </p>
                <div className="mt-6 flex gap-2">
                  <span className="text-xs px-3 py-1 rounded-full glass border border-white/5 text-[var(--color-accent-blue)]">Data Science</span>
                  <span className="text-xs px-3 py-1 rounded-full glass border border-white/5 text-[var(--color-accent-purple)]">Agentic AI</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section
        id="skills"
        className="py-32 w-full relative z-10"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,212,255,0.04) 0%, transparent 70%)",
          backgroundColor: "var(--color-background-primary)",
        }}
      >
        <div className="container mx-auto px-6 max-w-5xl flex flex-col items-center text-center">
            <h2 className="heading-display text-4xl md:text-5xl mb-6">
              Skills <span className="text-gradient-accent">Constellation</span>
            </h2>
            <p className="text-[var(--color-text-secondary)] max-w-2xl mb-16">
              An orbiting constellation of technologies — built to design, scale, and analyze.
            </p>

            <div
              className="w-full relative z-20"
              style={{ height: "70vh", minHeight: "600px" }}
            >
              <SkillsUniverse3D />
            </div>
        </div>
      </section>

      <ProjectsSection />

      <div className="section-divider" />

      <HobbiesSection />

      <div className="section-divider" />

      <BlogSection />

      <div className="section-divider" />

      <RecommendedBlogsSection />

      <div className="section-divider" />

      <IdeasSection />

      <div className="section-divider" />

      <PhysicsPlayground />

      <div className="section-divider" />

      <section id="contact" className="py-32 min-h-screen w-full flex items-center justify-center relative z-10 bg-[var(--color-background-primary)]">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <motion.h2
            className="heading-display text-5xl md:text-7xl mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            Let's <span className="text-gradient">Connect.</span>
          </motion.h2>
          <motion.p
            className="text-xl text-[var(--color-text-secondary)] mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            Have a project in mind, or just want to say hi? I'm currently open for new opportunities.
          </motion.p>

          {/* Email Section */}
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <a
              href="mailto:priyanshpal28@gmail.com"
              className="inline-flex items-center gap-3 glass-card px-6 py-4 rounded-full hover:bg-white/8 transition-all duration-300 hover:translate-y-[-2px] group"
              data-cursor-interactive
            >
              <Mail className="w-5 h-5 text-[var(--color-accent-blue)] group-hover:scale-110 transition-transform" />
              <span className="text-white font-mono">priyanshpal28@gmail.com</span>
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="mb-16 flex justify-center gap-4 flex-wrap"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          >
            {[
              { icon: FaGithub, url: "https://github.com/dopaminechillzz", label: "GitHub" },
              { icon: FaLinkedin, url: "https://www.linkedin.com/in/priyansh-pal-0b1006263/", label: "LinkedIn" },
              { icon: FaSlack, url: "https://slack.com", label: "Slack" },
              { icon: FaMedium, url: "https://medium.com", label: "Medium" },
            ].map((social) => {
              const IconComponent = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 glass rounded-full hover:bg-white/8 transition-all duration-300 hover:scale-110 hover:text-[var(--color-accent-blue)]"
                  data-cursor-interactive
                  aria-label={social.label}
                  title={social.label}
                >
                  <IconComponent className="text-xl" />
                </a>
              );
            })}
          </motion.div>

          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-12"></div>

          <p className="text-sm text-[var(--color-text-muted)] mb-12">Or send me a message directly below</p>

          <form className="max-w-2xl mx-auto space-y-6 text-left">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm text-gray-400 pl-4">Name</label>
                <input type="text" className="w-full glass bg-transparent px-6 py-4 rounded-full border border-white/10 text-white focus:outline-none focus:border-[var(--color-accent-blue)] transition-colors" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-gray-400 pl-4">Email</label>
                <input type="email" className="w-full glass bg-transparent px-6 py-4 rounded-full border border-white/10 text-white focus:outline-none focus:border-[var(--color-accent-blue)] transition-colors" placeholder="john@example.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm text-gray-400 pl-4">Message</label>
              <textarea rows={4} className="w-full glass bg-transparent px-6 py-4 rounded-3xl border border-white/10 text-white focus:outline-none focus:border-[var(--color-accent-blue)] transition-colors resize-none" placeholder="Tell me about your project..."></textarea>
            </div>

            <button
               type="submit"
               onClick={playClickSound}
               data-cursor-interactive
               className="w-full py-4 mt-4 rounded-full bg-[var(--color-accent-blue)] text-black font-bold uppercase tracking-widest hover:brightness-110 transition-all flex items-center justify-center gap-2"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      <div className="section-divider" />

      <footer className="w-full py-8 bg-[var(--color-background-primary)]">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© 2026 Priyansh Pal. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Built with <span className="text-white">Next.js & Three.js</span></p>
        </div>
      </footer>
    </main>
  );
}