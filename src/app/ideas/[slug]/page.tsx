import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, FlaskConical } from "lucide-react";
import CustomCursor from "@/components/ui/CustomCursor";
import GlassNavbar from "@/components/layout/GlassNavbar";
import { IDEAS } from "@/lib/data/ideas";

export function generateStaticParams() {
  return IDEAS.map((idea) => ({ slug: idea.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const idea = IDEAS.find((i) => i.slug === slug);

  if (!idea) {
    return {
      title: "Idea Not Found",
    };
  }

  return {
    title: `${idea.title} | Brainstorming Ideas`,
    description: idea.summary,
  };
}

export default async function IdeaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idea = IDEAS.find((i) => i.slug === slug);

  if (!idea) {
    notFound();
  }

  return (
    <main className="relative min-h-screen bg-[var(--color-background-primary)] selection:bg-[var(--color-accent-blue)] selection:text-white">
      <CustomCursor />
      <GlassNavbar />

      <article className="container mx-auto px-6 max-w-3xl pt-40 pb-32">
        <Link
          href="/#ideas"
          className="inline-flex items-center gap-2 text-sm text-[var(--color-text-muted)] hover:text-white transition-colors mb-10 focus-visible:ring-2 focus-visible:ring-[var(--color-accent-blue)] rounded-full px-2 py-1 -ml-2"
          data-cursor-interactive
        >
          <ArrowLeft className="w-4 h-4" /> Back to ideas
        </Link>

        <header className="mb-12">
          <div className="flex items-center gap-3 mb-4">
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
          <h1 className="heading-display text-4xl md:text-6xl text-white mb-4">
            {idea.emoji && <span className="mr-4">{idea.emoji}</span>}
            {idea.title}
          </h1>
          <p className="text-lg md:text-xl text-[var(--color-text-secondary)] leading-relaxed">
            {idea.summary}
          </p>
        </header>

        <section className="mb-12">
          <p className="text-2xl md:text-3xl text-white leading-snug font-display tracking-tight">
            &ldquo;{idea.articulation.hook}&rdquo;
          </p>
        </section>

        <section className="mb-12">
          <h2 className="heading-display text-2xl md:text-3xl text-white mb-4">
            The Problem
          </h2>
          <p className="text-[var(--color-text-secondary)] leading-relaxed">
            {idea.articulation.problem}
          </p>
        </section>

        <section className="mb-12">
          <h2 className="heading-display text-2xl md:text-3xl text-white mb-4">
            The Concept
          </h2>
          <p className="text-[var(--color-text-secondary)] leading-relaxed">
            {idea.articulation.concept}
          </p>
        </section>

        <section className="mb-12">
          <h2 className="heading-display text-2xl md:text-3xl text-white mb-4">
            Possible Experiments
          </h2>
          <ul className="space-y-4">
            {idea.articulation.experiments.map((experiment, index) => (
              <li
                key={index}
                className="glass-card p-5 rounded-2xl flex items-start gap-4"
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[var(--color-accent-blue)] font-mono text-sm">
                  {index + 1}
                </div>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">
                  {experiment}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="glass-card p-6 md:p-8 rounded-2xl border-l-4 border-[var(--color-accent-blue)] mb-12">
          <div className="flex items-center gap-3 mb-4">
            <FlaskConical className="w-5 h-5 text-[var(--color-accent-blue)]" />
            <h2 className="heading-display text-xl md:text-2xl text-white">
              The Wild Outcome
            </h2>
          </div>
          <p className="text-[var(--color-text-secondary)] leading-relaxed">
            {idea.articulation.wildOutcome}
          </p>
        </section>

        {idea.relatedLinks && idea.relatedLinks.length > 0 && (
          <section>
            <h2 className="heading-display text-xl md:text-2xl text-white mb-4">
              Related Links
            </h2>
            <div className="flex flex-wrap gap-3">
              {idea.relatedLinks.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 rounded-full glass hover:bg-white/8 transition-colors text-sm text-white"
                  data-cursor-interactive
                >
                  {link.label}
                </a>
              ))}
            </div>
          </section>
        )}
      </article>
    </main>
  );
}
