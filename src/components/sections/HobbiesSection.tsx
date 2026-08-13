"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import BooksModal from "@/components/ui/BooksModal";
import PodcastsModal from "@/components/ui/PodcastsModal";

const HOBBIES = [
  {
    id: 1,
    name: "Reading",
    icon: "📚",
    description: "Deep dives into technical books, research papers, and thought-provoking narratives that expand my perspective on AI and data.",
  },
  {
    id: 2,
    name: "Travelling",
    icon: "✈️",
    description: "Exploring new places, cultures, and perspectives. Travel fuels creativity and brings fresh insights to problem-solving.",
  },
  {
    id: 3,
    name: "Listening to Podcasts",
    icon: "🎧",
    description: "Staying updated with the latest trends in AI, tech, and entrepreneurship through thoughtful podcast discussions.",
  },
  {
    id: 4,
    name: "Learning New AI Tools",
    icon: "🤖",
    description: "Constantly experimenting with emerging AI technologies and tools to stay at the forefront of innovation.",
  },
];

export default function HobbiesSection() {
  const [isBooksModalOpen, setIsBooksModalOpen] = useState(false);
  const [isPodcastsModalOpen, setIsPodcastsModalOpen] = useState(false);

  return (
    <>
      <section
        id="hobbies"
        className="py-32 w-full relative z-10 bg-[var(--color-background-primary)] overflow-hidden"
      >
        <div className="container mx-auto px-6 max-w-5xl flex flex-col items-center">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="heading-display text-4xl md:text-5xl mb-6">
              Beyond <span className="text-gradient-accent">Code</span>
            </h2>
            <p className="text-[var(--color-text-secondary)] max-w-2xl mx-auto">
              What fuels my curiosity and keeps my mind sharp outside of work.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {HOBBIES.map((hobby, index) => {
              const isClickable = hobby.id === 1 || hobby.id === 3;
              const handleCardClick = () => {
                if (hobby.id === 1) setIsBooksModalOpen(true);
                if (hobby.id === 3) setIsPodcastsModalOpen(true);
              };

              return (
                <motion.div
                  key={hobby.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.6,
                    ease: [0.16, 1, 0.3, 1],
                    delay: index * 0.1,
                  }}
                >
                  <div
                    onClick={isClickable ? handleCardClick : undefined}
                    className={`glass-card p-8 rounded-2xl hover:bg-white/8 transition-all duration-300 hover:translate-y-[-2px] ${
                      isClickable ? "cursor-pointer" : ""
                    }`}
                    data-cursor-interactive={isClickable}
                  >
                <div className="flex items-start gap-4">
                  <span className="text-5xl">{hobby.icon}</span>
                  <div className="flex-1">
                    <h3 className="heading-display text-xl text-white mb-2">
                      {hobby.name}
                    </h3>
                    <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                      {hobby.description}
                    </p>
                    {hobby.id === 1 && (
                      <p className="text-xs text-[var(--color-accent-blue)] mt-3 font-mono">
                        ✨ Click to see my reading list
                      </p>
                    )}
                    {hobby.id === 3 && (
                      <p className="text-xs text-[var(--color-accent-blue)] mt-3 font-mono">
                        ✨ Click to see my favorite podcasts
                      </p>
                    )}
                  </div>
                </div>
              </div>
                </motion.div>
            );
          })}
          </div>
        </div>
      </section>

      <BooksModal isOpen={isBooksModalOpen} onClose={() => setIsBooksModalOpen(false)} />
      <PodcastsModal isOpen={isPodcastsModalOpen} onClose={() => setIsPodcastsModalOpen(false)} />
    </>
  );
}
