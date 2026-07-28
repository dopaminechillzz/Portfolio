"use client";

import CustomCursor from "@/components/ui/CustomCursor";
import GlassNavbar from "@/components/layout/GlassNavbar";
import HeroSection from "@/components/sections/HeroSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import HobbiesSection from "@/components/sections/HobbiesSection";
import BlogSection from "@/components/sections/BlogSection";
import IdeasSection from "@/components/sections/IdeasSection";
import SkillsUniverse3D from "@/components/sections/SkillsUniverse3D";
import { playClickSound } from "@/lib/audio";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaSlack, FaMedium } from "react-icons/fa";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[var(--color-background-primary)] selection:bg-[var(--color-accent-blue)] selection:text-white">
      <CustomCursor />
      <GlassNavbar />

      <HeroSection />

      <section id="about" className="py-32 w-full flex flex-col items-center justify-center border-t border-white/5 relative z-10 bg-[var(--color-background-primary)]">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Story/Stats */}
            <div>
              <h2 className="heading-display text-4xl md:text-5xl mb-6">Redefining Data.</h2>
              <p className="text-lg text-[var(--color-text-secondary)] mb-8 leading-relaxed">
                I am Priyansh Pal, a multidisciplinary engineer operating at the intersection of Data Science, Machine Learning, and Generative AI.
                My focus isn't just on writing code, but on building autonomous Agentic AI systems that scale business logic
                and uncover profound insights from raw data.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/10">
                <div>
                  <h4 className="text-4xl text-[var(--color-accent-blue)] font-display font-bold">20+</h4>
                  <p className="text-sm text-gray-400 mt-2">Projects Completed</p>
                </div>
                <div>
                  <h4 className="text-4xl text-white font-display font-bold">10+</h4>
                  <p className="text-sm text-gray-400 mt-2">AI Agents Built</p>
                </div>
              </div>
            </div>

            {/* Abstract visual placeholder for portrait */}
            <div className="w-full aspect-[4/5] glass-card rounded-3xl overflow-hidden relative" data-cursor-interactive>
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                 <p className="text-white/20 uppercase tracking-widest text-sm">Portrait Placeholder</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="skills"
        className="py-32 w-full relative z-10 border-t border-white/5"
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

      <HobbiesSection />

      <BlogSection />

      <IdeasSection />

      <section id="contact" className="py-32 min-h-screen w-full flex items-center justify-center border-t border-white/5 relative z-10 bg-[var(--color-background-primary)]">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h2 className="heading-display text-5xl md:text-7xl mb-8">Let's <span className="text-gradient">Connect.</span></h2>
          <p className="text-xl text-[var(--color-text-secondary)] mb-12">
            Have a project in mind, or just want to say hi? I'm currently open for new opportunities.
          </p>

          {/* Email Section */}
          <div className="mb-16">
            <a
              href="mailto:priyanshpal28@gmail.com"
              className="inline-flex items-center gap-3 glass-card px-6 py-4 rounded-full hover:bg-white/8 transition-all duration-300 hover:translate-y-[-2px] group"
              data-cursor-interactive
            >
              <Mail className="w-5 h-5 text-[var(--color-accent-blue)] group-hover:scale-110 transition-transform" />
              <span className="text-white font-mono">priyanshpal28@gmail.com</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="mb-16 flex justify-center gap-4 flex-wrap">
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
          </div>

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

      <footer className="w-full py-8 border-t border-white/5 bg-[var(--color-background-primary)]">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© 2026 Priyansh Pal. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Built with <span className="text-white">Next.js & Three.js</span></p>
        </div>
      </footer>
    </main>
  );
}