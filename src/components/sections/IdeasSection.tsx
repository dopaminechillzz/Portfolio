"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { IDEAS } from "@/lib/data/ideas";

export default function IdeasSection() {
  return (
    <section
      id="ideas"
      className="py-32 w-full relative z-10 bg-[var(--color-background-primary)] border-t border-white/5 overflow-hidden"
    >
      <div className="container mx-auto px-6 max-w-5xl flex flex-col items-center">
        <div className="text-center mb-16 w-full">
          <h2 className="heading-display text-4xl md:text-5xl mb-6">
            Brainstorming New{" "}
            <span className="text-gradient-accent">Ideas</span>
          </h2>
          <p className="text-[var(--color-text-secondary)] max-w-2xl mx-auto">
            Half-baked concepts, wild experiments, and possible future projects.
            Click one to explore the full articulation.
          </p>
        </div>

        <div className="space-y-6 w-full">
          {IDEAS.map((idea, index) => (
            <motion.div
              key={idea.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1],
                delay: index * 0.08,
              }}
            >
              <Link
                href={`/ideas/${idea.slug}`}
                className="glass-card p-6 md:p-8 rounded-2xl hover:bg-white/8 transition-all duration-300 hover:translate-y-[-4px] group block"
                data-cursor-interactive
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  {idea.emoji && (
                    <span className="text-4xl flex-shrink-0">{idea.emoji}</span>
                  )}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="inline-block px-3 py-1 text-xs font-mono tracking-widest uppercase rounded-full bg-white/5 text-[var(--color-accent-blue)]">
                        {idea.category}
                      </span>
                      <span className="text-xs text-[var(--color-text-muted)]">
                        {new Date(idea.createdAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                    <h3 className="heading-display text-lg md:text-xl text-white mb-2 group-hover:text-[var(--color-accent-blue)] transition-colors">
                      {idea.title}
                    </h3>
                    <p className="text-sm md:text-base text-[var(--color-text-secondary)] leading-relaxed">
                      {idea.summary}
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <div className="p-3 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors flex items-center justify-center">
                      <ArrowRight className="w-5 h-5 text-[var(--color-accent-blue)] group-hover:translate-x-1 transition-transform" />
                    </div>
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
