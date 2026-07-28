"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Play, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: number;
  title: string;
  category: string;
  color: string;
  stack: string;
  imageUrl?: string;
  githubUrl?: string;
  demoUrl?: string;
}

const PROJECTS: Project[] = [
  {
    id: 0,
    title: "AI Video Assistant",
    category: "Generative AI",
    color: "#00D4FF",
    stack: "Built with LangChain, Vector DB, YT-DLP, and advanced Gen AI tooling.",
    imageUrl: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80",
    githubUrl: "https://github.com/dopaminechillzz/AI-Video-Assistant-RAG-",
    demoUrl: "https://ai-video-assists.streamlit.app/",
  },
  {
    id: 1,
    title: "Cancer Patients EDA",
    category: "Data Science",
    color: "#8B5CF6",
    stack: "Python Exploratory Data Analysis (EDA) on 50,000+ cancer patients to uncover treatment and health trends.",
    imageUrl: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=1200&q=80",
    githubUrl: "https://github.com/dopaminechillzz/EDA-Project-on-Cancer-Patients-Data"
  },
  {
    id: 2,
    title: "Spotify Analytics Dashboard",
    category: "Data Visualization",
    color: "#1DB954",
    stack: "Power BI dashboard analyzing Spotify tracks, albums, and artist statistics with custom data modeling.",
    imageUrl: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1200&q=80",
    githubUrl: "https://github.com/dopaminechillzz/Spotify-Dashboard-using-Power-BI"
  },
  {
    id: 3,
    title: "Uber Analytics Dashboard",
    category: "Data Engineering",
    color: "#F59E0B",
    stack: "End-to-end data pipeline built with Mage AI, Google Cloud Platform (GCP), BigQuery, Looker Studio, and Python.",
    imageUrl: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80",
    githubUrl: "https://github.com/dopaminechillzz/Uber-Analytics-Dasboard"
  },
  {
    id: 4,
    title: "Electronics-EDA using SQL",
    category: "Database Analytics",
    color: "#EC4899",
    stack: "PostgreSQL analytics to extract action-oriented insights including revenue performance, transaction patterns, and device profiling.",
    imageUrl: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?auto=format&fit=crop&w=1200&q=80",
    githubUrl: "https://github.com/dopaminechillzz/ELECTRNOICS-EDA-SQL"
  },
];

export default function HorizontalScrollProjects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;

    if (!container || !track) return;

    const sections = gsap.utils.toArray(track.children);

    // Create horizontal scroll animation
    const tl = gsap.to(sections, {
      xPercent: -100 * (sections.length - 1),
      ease: "none",
      scrollTrigger: {
        trigger: container,
        pin: true,
        scrub: 0.8,
        end: () => "+=" + track.offsetWidth,
      },
    });

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  const hasGithubLink = Boolean(selectedProject?.githubUrl && selectedProject.githubUrl !== "#");
  const hasDemoLink = Boolean(selectedProject?.demoUrl && selectedProject.demoUrl !== "#");

  return (
    <>
      <section
        id="projects"
        ref={containerRef}
        className="h-screen w-full overflow-hidden bg-[var(--color-background-secondary)] relative flex items-center"
      >
        <div
          ref={trackRef}
          className="flex h-full items-center pl-[5vw] pr-[5vw] gap-12 sm:gap-24 w-[500vw] sm:w-[360vw]"
        >
          {/* Intro Slide */}
          <div className="w-[80vw] sm:w-[40vw] flex-shrink-0">
            <h2 className="heading-display text-5xl md:text-7xl mb-6">
              Featured <br />
              <span className="text-gradient">Case Studies</span>
            </h2>
            <p className="text-xl text-[var(--color-text-secondary)]">
              A selection of cinematic projects emphasizing Agentic AI, Generative AI, and Machine Learning architecture.
            </p>
          </div>

          {/* Project Cards */}
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedProject(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              className="w-[80vw] sm:w-[50vw] h-[60vh] sm:h-[70vh] flex-shrink-0 relative glass-card group cursor-pointer overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-blue)]"
              data-cursor-interactive
              aria-label={`Open project options for ${project.title}`}
            >
              {/* Dark gradient overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>

              {/* Cinematic Image Background */}
              <div className="absolute inset-0 bg-[#111] transition-transform duration-700 ease-out group-hover:scale-105">
                {project.imageUrl && (
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-25 transition-opacity duration-700 ease-out group-hover:opacity-40"
                    loading="lazy"
                  />
                )}
                <div className="absolute inset-0 opacity-25" style={{ background: `radial-gradient(circle at center, ${project.color} 0%, transparent 70%)` }}></div>
              </div>

              <div className="absolute bottom-0 left-0 p-8 sm:p-12 z-20 w-full flex justify-between items-end gap-6">
                <div>
                  <p className="text-sm tracking-widest uppercase mb-2" style={{ color: project.color }}>
                    {project.category}
                  </p>
                  <h3 className="heading-display text-3xl md:text-5xl group-hover:translate-x-2 transition-transform duration-300">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text-secondary)] mt-4 max-w-xl leading-relaxed">
                    {project.stack}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-4 group-hover:translate-x-0">
                  <ExternalLink className="w-5 h-5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
              className="fixed inset-0 z-[70] flex items-center justify-center p-6"
            >
              <div
                className="w-full max-w-xl glass-card rounded-3xl p-8 border border-white/10"
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-visit-modal-title"
              >
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-accent-blue)] mb-2">Project Link Options</p>
                    <h3 id="project-visit-modal-title" className="heading-display text-2xl md:text-3xl">
                      {selectedProject.title}
                    </h3>
                  </div>

                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors"
                    aria-label="Close project options"
                    data-cursor-interactive
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <p className="text-[var(--color-text-secondary)] mb-8 leading-relaxed">
                  Where would you like to go?
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <a
                    href={selectedProject.githubUrl || undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      if (!hasGithubLink) {
                        e.preventDefault();
                      }
                    }}
                    className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-semibold transition-all ${
                      hasGithubLink
                        ? "bg-white text-black hover:bg-gray-200"
                        : "bg-white/10 text-white/40 cursor-not-allowed"
                    }`}
                    aria-disabled={!hasGithubLink}
                  >
                    <FaGithub className="w-4 h-4" />
                    Visit GitHub
                  </a>

                  <a
                    href={selectedProject.demoUrl || undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      if (!hasDemoLink) {
                        e.preventDefault();
                      }
                    }}
                    className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-semibold transition-all ${
                      hasDemoLink
                        ? "bg-[var(--color-accent-blue)] text-black hover:brightness-110"
                        : "bg-[var(--color-accent-blue)]/20 text-white/40 cursor-not-allowed"
                    }`}
                    aria-disabled={!hasDemoLink}
                  >
                    <Play className="w-4 h-4" />
                    View Live Demo
                  </a>
                </div>

                {(!hasGithubLink || !hasDemoLink) && (
                  <p className="text-xs text-[var(--color-text-muted)] mt-5">
                    Add project-specific GitHub and demo links in <span className="font-mono">src/components/sections/ProjectsSection.tsx</span> to enable both buttons.
                  </p>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
