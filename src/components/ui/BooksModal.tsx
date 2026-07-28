"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";

const BOOKS = [
  {
    id: 1,
    title: "The Theory of Everything",
    author: "Stephen Hawking",
    emoji: "🌌",
    note: "Mind-bending exploration of physics and the universe's fundamental laws.",
  },
  {
    id: 2,
    title: "A Brief History of Time",
    author: "Stephen Hawking",
    emoji: "⏰",
    note: "A fascinating journey through cosmology, black holes, and time itself.",
  },
  {
    id: 3,
    title: "Sapiens",
    author: "Yuval Noah Harari",
    emoji: "🌍",
    note: "An enlightening narrative of human history and our collective future.",
  },
  {
    id: 4,
    title: "Little Women",
    author: "Louisa May Alcott",
    emoji: "👭",
    note: "A timeless classic about family, growth, and human connection.",
  },
];

interface BooksModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BooksModal({ isOpen, onClose }: BooksModalProps) {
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
              aria-labelledby="books-modal-title"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <h2 id="books-modal-title" className="heading-display text-3xl md:text-4xl text-white">
                  My Reading <span className="text-gradient-accent">List</span>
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

              {/* Books Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {BOOKS.map((book) => (
                  <motion.div
                    key={book.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: book.id * 0.1 }}
                    className="glass p-6 rounded-2xl hover:bg-white/8 transition-all duration-300 hover:translate-y-[-2px]"
                  >
                    <div className="flex items-start gap-4">
                      <span className="text-4xl">{book.emoji}</span>
                      <div className="flex-1">
                        <h3 className="heading-display text-lg text-white mb-1">
                          {book.title}
                        </h3>
                        <p className="text-sm text-[var(--color-accent-blue)] font-mono mb-3">
                          {book.author}
                        </p>
                        <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
                          {book.note}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
