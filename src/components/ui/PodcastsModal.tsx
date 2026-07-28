"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { FaYoutube } from "react-icons/fa";
import { useEffect, useRef } from "react";

const PODCASTS = [
  {
    id: 1,
    title: "StarTalk",
    host: "Neil deGrasse Tyson",
    emoji: "🌌",
    youtubeUrl: "https://www.youtube.com/@StarTalk",
    note: "Exploring the intersection of science, pop culture, and comedy with Neil deGrasse Tyson and guests.",
  },
  {
    id: 2,
    title: "The Tim Ferriss Show",
    host: "Tim Ferriss",
    emoji: "💡",
    youtubeUrl: "https://www.youtube.com/@TimFerriss",
    note: "Deconstructing world-class performers to extract tactics, tools, and routines you can use.",
  },
  {
    id: 3,
    title: "Bookworm",
    host: "Mike Schmitz & Joe Buhlig",
    emoji: "🐛",
    youtubeUrl: "https://www.youtube.com/c/BookwormFM",
    note: "A bi-weekly podcast discussing productivity, books, and implementing lessons in modern life.",
  },
  {
    id: 4,
    title: "The Joe Rogan Experience",
    host: "Joe Rogan",
    emoji: "🎙️",
    youtubeUrl: "https://www.youtube.com/@joerogan",
    note: "One of the world's most popular podcasts featuring long-form conversations with comedians, scientists, athletes, and artists.",
  },
];

interface PodcastsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PodcastsModal({ isOpen, onClose }: PodcastsModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 350, damping: 30 }}
            className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="pointer-events-auto w-[90%] max-w-3xl max-h-[80vh] overflow-y-auto glass-card rounded-3xl p-8 md:p-10 border border-white/10"
              role="dialog"
              aria-modal="true"
              aria-labelledby="podcasts-modal-title"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <h2 id="podcasts-modal-title" className="heading-display text-3xl md:text-4xl text-white">
                  Favorite <span className="text-gradient-accent">Podcasts</span>
                </h2>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors"
                  aria-label="Close modal"
                  data-cursor-interactive
                >
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>

              {/* Podcasts Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {PODCASTS.map((podcast) => (
                  <a
                    key={podcast.id}
                    href={podcast.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block group"
                    data-cursor-interactive
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: podcast.id * 0.1 }}
                      className="glass p-6 rounded-2xl hover:bg-white/8 transition-all duration-300 hover:translate-y-[-2px] h-full flex flex-col justify-between border border-white/5 hover:border-white/10"
                    >
                      <div className="flex items-start gap-4">
                        <span className="text-4xl">{podcast.emoji}</span>
                        <div className="flex-1">
                          <h3 className="heading-display text-lg text-white mb-1 group-hover:text-[var(--color-accent-blue)] transition-colors">
                            {podcast.title}
                          </h3>
                          <p className="text-sm text-[var(--color-text-secondary)] font-mono mb-3">
                            {podcast.host}
                          </p>
                          <p className="text-xs text-[var(--color-text-muted)] leading-relaxed mb-4">
                            {podcast.note}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-end text-xs text-red-500 font-mono gap-1.5 group-hover:translate-x-1 transition-transform">
                        <FaYoutube className="w-4 h-4" />
                        <span>Watch on YouTube</span>
                      </div>
                    </motion.div>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
