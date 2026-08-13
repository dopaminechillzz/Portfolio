"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ARTICLES = [
  {
    id: 1,
    title: "Building Autonomous Agents with LangChain",
    date: "2026-01-15",
    category: "Generative AI",
    excerpt:
      "A deep dive into creating intelligent agents that can reason, plan, and execute tasks autonomously using modern LLM frameworks.",
    link: "#",
    isExternal: false,
  },
  {
    id: 2,
    title: "The Future of Agentic AI Systems",
    date: "2026-02-20",
    category: "AI Research",
    excerpt:
      "Exploring how multi-agent systems are reshaping enterprise automation and decision-making processes at scale.",
    link: "https://example.com/agentic-ai",
    isExternal: true,
  },
  {
    id: 3,
    title: "Data Pipelines That Scale: Lessons Learned",
    date: "2026-03-10",
    category: "Data Engineering",
    excerpt:
      "Practical insights from building and maintaining data pipelines that handle millions of events daily without breaking a sweat.",
    link: "#",
    isExternal: false,
  },
  {
    id: 4,
    title: "Prompt Engineering: An Art and Science",
    date: "2026-04-05",
    category: "Generative AI",
    excerpt:
      "Techniques and best practices for crafting prompts that unlock the full potential of large language models.",
    link: "https://example.com/prompt-engineering",
    isExternal: true,
  },
];

export default function BlogSection() {
  return (
    <section
      id="blog"
      className="py-32 w-full relative z-10 bg-[var(--color-background-primary)] overflow-hidden"
    >
      <div className="container mx-auto px-6 max-w-5xl flex flex-col items-center">
        <motion.div
          className="text-center mb-16 w-full"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="heading-display text-4xl md:text-5xl mb-6">
            Latest <span className="text-gradient">Insights</span>
          </h2>
          <p className="text-[var(--color-text-secondary)] max-w-2xl mx-auto">
            Articles I&apos;ve written or found compelling. Deep thoughts on AI, data, and building at scale.
          </p>
        </motion.div>

        <div className="space-y-6 w-full">
          {ARTICLES.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
                delay: index * 0.1,
              }}
            >
            <a
              key={article.id}
              href={article.link}
              target={article.isExternal ? "_blank" : "_self"}
              rel={article.isExternal ? "noopener noreferrer" : ""}
              className="glass-card p-6 md:p-8 rounded-2xl hover:bg-white/8 transition-all duration-300 hover:translate-y-[-4px] group cursor-pointer block"
              data-cursor-interactive
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="inline-block px-3 py-1 text-xs font-mono tracking-widest uppercase rounded-full bg-white/5 text-[var(--color-accent-blue)]">
                      {article.category}
                    </span>
                    <span className="text-xs text-[var(--color-text-muted)]">
                      {new Date(article.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                  <h3 className="heading-display text-lg md:text-xl text-white mb-2 group-hover:text-[var(--color-accent-blue)] transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-sm md:text-base text-[var(--color-text-secondary)] leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <div className="p-3 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors flex items-center justify-center">
                    <ArrowRight className="w-5 h-5 text-[var(--color-accent-blue)] group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
