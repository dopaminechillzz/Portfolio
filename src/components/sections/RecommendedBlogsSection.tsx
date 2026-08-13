"use client";

import { motion } from "framer-motion";
import CarouselStacked from "@/components/ui/carousel-07";

export default function RecommendedBlogsSection() {
  return (
    <section
      id="reads"
      className="py-32 w-full relative z-10 bg-[var(--color-background-primary)] overflow-hidden"
    >
      <div className="container mx-auto px-6 max-w-7xl flex flex-col items-center">
        <motion.div
          className="text-center mb-8 w-full"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="heading-display text-4xl md:text-5xl mb-6">
            Interesting <span className="text-gradient">Reads</span>
          </h2>
          <p className="text-[var(--color-text-secondary)] max-w-2xl mx-auto">
            Blogs and papers that shaped my thinking. Curated picks on AI, engineering, and the future of tech.
          </p>
        </motion.div>

        <motion.div
          className="w-full"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          <CarouselStacked />
        </motion.div>
      </div>
    </section>
  );
}
