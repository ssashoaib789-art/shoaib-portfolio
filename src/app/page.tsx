
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  ChevronLeft,
  ChevronRight,
  Code2,
  Database,
  Download,
  ExternalLink,
  Images,
  Mail,
  MapPin,
  Play,
  Sparkles,
  X,
} from "lucide-react";

const ragScreenshots = [
  {
    src: "/projects/rag-interface.png",
    title: "Document Q&A Interface",
    description: "The Streamlit interface for querying a PDF knowledge base.",
  },
  {
    src: "/projects/rag-answer.png",
    title: "Grounded Answer & Citation",
    description: "A generated answer supported by a PDF source reference.",
  },
  {
    src: "/projects/rag-fallback.png",
    title: "Unsupported Question Handling",
    description: "A fallback when the documents do not contain the answer.",
  },
];

const projects = [
  {
    number: "01",
    category: "GENERATIVE AI / RAG",
    title: "RAG Document Q&A",
    description:
      "Built a document intelligence application that retrieves relevant PDF content and generates context-grounded answers using a local language model. Includes source citations and fallback handling for unsupported questions.",
    tags: [
      "Python",
      "Streamlit",
      "Ollama",
      "Qwen 2.5 3B",
      "ChromaDB",
      "Embeddings",
    ],
    link: "https://github.com/ssashoaib789-art/rag-document-qa",
    demo: "https://www.loom.com/share/d18c7c31e0184c248aa5772455d266a1",
    image: "/projects/rag-interface.png",
    gradient: "from-violet-600/20 via-indigo-500/10 to-transparent",
    icon: BrainCircuit,
    hasGallery: true,
  },
  {
    number: "02",
    category: "MACHINE LEARNING",
    title: "Predictive Maintenance for Electrical Motors",
    description:
      "Developed a machine learning pipeline to process electrical motor sensor signals, extract statistical features, and classify motor conditions using supervised learning.",
    tags: [
      "Python",
      "Scikit-learn",
      "Random Forest",
      "Signal Processing",
    ],
    link: "",
    demo: "",
    image: "",
    gradient: "from-cyan-600/20 via-blue-500/10 to-transparent",
    icon: Database,
    hasGallery: false,
  },
  {
    number: "03",
    category: "HEALTHCARE AI",
    title: "Healthcare Intelligence System",
    description:
      "Created a healthcare intelligence application combining machine learning, anomaly detection, and interactive dashboards for exploring health-related data.",
    tags: ["Python", "Streamlit", "Scikit-learn", "SQLite"],
    link: "",
    demo: "",
    image: "",
    gradient: "from-emerald-600/20 via-teal-500/10 to-transparent",
    icon: Sparkles,
    hasGallery: false,
  },
];

const skills = [
  {
    title: "AI & Machine Learning",
    icon: BrainCircuit,
    items: [
      "Python",
      "Machine Learning",
      "PyTorch",
      "Scikit-learn",
      "Transformers",
    ],
  },
  {
    title: "Generative AI",
    icon: Sparkles,
    items: [
      "Retrieval-Augmented Generation",
      "LLMs",
      "Ollama",
      "Embeddings",
      "Vector Databases",
      "ChromaDB",
    ],
  },
  {
    title: "Development & Tools",
    icon: Code2,
    items: ["Flask", "Streamlit", "SQL", "Git", "GitHub", "REST APIs"],
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export default function Home() {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [activeScreenshot, setActiveScreenshot] = useState(0);
  const reducedMotion = useReducedMotion();

  const openGallery = (index = 0) => {
    setActiveScreenshot(index);
    setGalleryOpen(true);
  };

  const changeScreenshot = (direction: number) => {
    setActiveScreenshot(
      (current) =>
        (current + direction + ragScreenshots.length) %
        ragScreenshots.length
    );
  };

  useEffect(() => {
    if (!galleryOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setGalleryOpen(false);

      if (event.key === "ArrowRight") {
        setActiveScreenshot((current) =>
          (current + 1) % ragScreenshots.length
        );
      }

      if (event.key === "ArrowLeft") {
        setActiveScreenshot(
          (current) =>
            (current - 1 + ragScreenshots.length) %
            ragScreenshots.length
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [galleryOpen]);

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#09090f] text-white selection:bg-violet-500/40">
      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#09090f]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-6">
          <a
            href="#home"
            aria-label="Shaik Shoaib Ahmed - Home"
            className="shrink-0 text-sm font-bold tracking-tight transition hover:opacity-80 sm:text-lg"
          >
            Shaik Shoaib{" "}
            <span className="text-violet-400">Ahmed.</span>
          </a>

          <div className="hidden items-center gap-7 text-sm text-zinc-400 md:flex">
            <a href="#about" className="transition hover:text-white">
              About
            </a>
            <a href="#experience" className="transition hover:text-white">
              Experience
            </a>
            <a href="#projects" className="transition hover:text-white">
              Projects
            </a>
            <a href="#skills" className="transition hover:text-white">
              Skills
            </a>
          </div>

          <a
            href="#contact"
            className="shrink-0 rounded-full border border-violet-400/40 px-3 py-2 text-xs font-medium text-violet-300 transition hover:bg-violet-500/10 sm:px-5 sm:text-sm"
          >
            Let&apos;s Talk ↗
          </a>
        </nav>
      </header>

      {/* HERO - ANIMATED INTRODUCTION */}
      <section
        id="home"
        className="relative mx-auto flex min-h-[85vh] max-w-6xl flex-col justify-center px-6 py-24"
      >
        <div className="pointer-events-none absolute right-0 top-20 h-80 w-80 rounded-full bg-violet-600/10 blur-[110px]" />

        <div className="relative">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2 text-xs text-emerald-400"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Open to AI / ML Opportunities
          </motion.div>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mb-5 text-sm font-medium uppercase tracking-[0.18em] text-violet-400 sm:tracking-[0.25em]"
          >
            Hello, I&apos;m Shaik Shoaib Ahmed
          </motion.p>

          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.25,
              ease: "easeOut",
            }}
            className="max-w-5xl text-5xl font-bold leading-[1.1] tracking-tight sm:text-7xl lg:text-8xl"
          >
            I build things
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              that think.
            </span>
          </motion.h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.45 }}
            className="mt-8 max-w-2xl text-lg leading-relaxed text-zinc-400"
          >
            AI Engineer focused on Generative AI, Retrieval-Augmented
            Generation, Machine Learning, and Python development.
            I enjoy turning complex ideas into working applications.
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-violet-500 px-7 py-3 font-medium transition hover:bg-violet-600"
            >
              Explore My Work <ArrowUpRight size={18} />
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3 font-medium transition hover:border-violet-400"
            >
              <Download size={18} />
              Resume
            </a>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="mt-14 flex flex-wrap items-center gap-6 text-sm text-zinc-500"
          >
            <span className="flex items-center gap-2">
              <MapPin size={16} />
              Andhra Pradesh, India
            </span>
            <span>AI Engineer · Python Developer</span>
          </motion.div>
        </div>

        <a
          href="#about"
          className="mt-16 flex items-center gap-2 text-sm text-zinc-500 transition hover:text-white"
        >
          Scroll to explore <ArrowDown size={16} />
        </a>
      </section>

      {/* ABOUT */}
      <section id="about" className="scroll-mt-20 border-t border-white/10 px-6 py-28">
        <motion.div {...fadeUp} className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm uppercase tracking-[0.2em] text-violet-400">
            01 / About
          </p>

          <h2 className="mb-8 text-4xl font-bold sm:text-5xl">
            A little about me.
          </h2>

          <div className="grid gap-12 md:grid-cols-2">
            <p className="text-lg leading-relaxed text-zinc-400">
              I&apos;m a 2026 B.Tech graduate in Electrical and
              Electronics Engineering with a specialization in
              Artificial Intelligence and Machine Learning from
              KL University.
            </p>

            <p className="text-lg leading-relaxed text-zinc-400">
              My interests include building intelligent applications,
              experimenting with large language models, and developing
              practical AI systems using Python. I&apos;m particularly
              interested in RAG pipelines, model evaluation, and
              real-world AI engineering.
            </p>
          </div>
        </motion.div>
      </section>

      {/* EXPERIENCE */}
      <section
        id="experience"
        className="scroll-mt-20 border-t border-white/10 bg-white/[0.02] px-6 py-28"
      >
        <motion.div {...fadeUp} className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm uppercase tracking-[0.2em] text-violet-400">
            02 / Experience
          </p>

          <h2 className="mb-12 text-4xl font-bold sm:text-5xl">
            Where I&apos;ve worked.
          </h2>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl font-semibold">
                  AI Engineer Intern
                </h3>
                <p className="mt-2 text-violet-400">
                  Quantum Algo Solutions
                </p>
              </div>

              <span className="text-sm text-zinc-500">
                Nov 2026 — Present
              </span>
            </div>

            <ul className="mt-8 list-disc space-y-4 pl-5 text-zinc-400">
              <li>
                Develop Python components for machine learning and
                Generative AI workflows.
              </li>
              <li>
                Work with model evaluation, data preparation, and
                experimentation using AI/ML libraries.
              </li>
              <li>
                Document experiments, findings, and technical
                implementation details.
              </li>
            </ul>
          </div>
        </motion.div>
      </section>

      {/* PROJECTS - ENHANCED PREVIEWS */}
      <section
        id="projects"
        className="scroll-mt-20 border-t border-white/10 px-6 py-28"
      >
        <div className="mx-auto max-w-6xl">
          <motion.div {...fadeUp} className="mb-14">
            <p className="mb-4 text-sm uppercase tracking-[0.2em] text-violet-400">
              03 / Selected Work
            </p>

            <h2 className="text-4xl font-bold sm:text-5xl">
              Things I&apos;ve built.
            </h2>

            <p className="mt-5 max-w-2xl text-zinc-400">
              A collection of projects exploring Generative AI,
              machine learning, and intelligent applications.
            </p>
          </motion.div>

          <div className="grid gap-7 md:grid-cols-2">
            {projects.map((project) => {
              const Icon = project.icon;

              return (
                <motion.article
                  key={project.number}
                  {...fadeUp}
                  className="group overflow-hidden rounded-3xl border border-white/10 bg-[#11111a] transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:shadow-[0_20px_60px_-30px_rgba(139,92,246,0.3)]"
                >
                  {/* IMAGE PREVIEW */}
                  <div
                    className={`relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-br ${project.gradient}`}
                  >
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.title} application interface`}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <Icon
                        size={72}
                        strokeWidth={1}
                        className="text-white/60 transition duration-500 group-hover:scale-110 group-hover:text-violet-300"
                      />
                    )}

                    {project.image && (
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11111a]/60 via-transparent to-transparent" />
                    )}

                    {project.hasGallery && (
                      <button
                        type="button"
                        onClick={() => openGallery(0)}
                        className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/80 px-4 py-2 text-xs font-medium text-white backdrop-blur-md transition hover:bg-violet-600"
                      >
                        <Images size={15} />
                        View Screenshots
                      </button>
                    )}
                  </div>

                  {/* PROJECT DETAILS */}
                  <div className="p-7">
                    <div className="mb-5 flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold tracking-[0.15em] text-violet-400">
                        {project.category}
                      </span>
                      <span className="text-sm text-zinc-600">
                        {project.number}
                      </span>
                    </div>

                    <h3 className="text-2xl font-semibold tracking-tight transition group-hover:text-violet-200">
                      {project.title}
                    </h3>

                    <p className="mt-4 leading-relaxed text-zinc-400">
                      {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-white/10 pt-6">
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-medium transition hover:text-violet-400"
                        >
                          View on GitHub
                          <ExternalLink size={15} />
                        </a>
                      )}

                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-medium text-violet-400 transition hover:text-violet-300"
                        >
                          <Play size={16} />
                          Watch Project Demo
                          <ExternalLink size={15} />
                        </a>
                      )}

                      {project.hasGallery && (
                        <button
                          type="button"
                          onClick={() => openGallery(0)}
                          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 transition hover:text-violet-400"
                        >
                          <Images size={16} />
                          View Gallery
                        </button>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className="scroll-mt-20 border-t border-white/10 bg-white/[0.02] px-6 py-28"
      >
        <motion.div {...fadeUp} className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm uppercase tracking-[0.2em] text-violet-400">
            04 / Expertise
          </p>

          <h2 className="mb-12 text-4xl font-bold sm:text-5xl">
            My technical toolkit.
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {skills.map((skill) => {
              const Icon = skill.icon;

              return (
                <div
                  key={skill.title}
                  className="rounded-3xl border border-white/10 bg-[#11111a] p-8 transition-all duration-300 hover:border-violet-400/30 hover:bg-[#151520]"
                >
                  <Icon
                    size={30}
                    className="mb-6 text-violet-400"
                  />

                  <h3 className="mb-6 text-xl font-semibold">
                    {skill.title}
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg bg-white/5 px-3 py-2 text-sm text-zinc-400"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="scroll-mt-20 border-t border-white/10 px-6 py-28"
      >
        <motion.div
          {...fadeUp}
          className="mx-auto max-w-6xl text-center"
        >
          <p className="mb-5 text-sm uppercase tracking-[0.2em] text-violet-400">
            05 / Contact
          </p>

          <h2 className="text-4xl font-bold sm:text-6xl">
            Let&apos;s build something
            <br />
            <span className="text-violet-400">intelligent.</span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl leading-relaxed text-zinc-400">
            Interested in AI engineering, machine learning, and
            Python development opportunities. Feel free to reach out.
          </p>

          <a
            href="mailto:ssashoaib789@gmail.com"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-violet-500 px-8 py-4 font-medium transition hover:bg-violet-600"
          >
            <Mail size={18} />
            Email Me
            <ArrowUpRight size={18} />
          </a>

          <div className="mt-12 flex justify-center gap-8 text-sm text-zinc-400">
            <a
              href="https://github.com/ssashoaib789-art"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/shoaib-ahmed-eee-aiml/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              LinkedIn ↗
            </a>
          </div>
        </motion.div>
      </section>

      {/* SARCASTIC DEVELOPER NOTE */}
      <section className="relative overflow-hidden border-t border-white/10 bg-[#0d0b16] px-6 py-20">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-96 max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/10 blur-[100px]" />

        <motion.div
          {...fadeUp}
          className="relative mx-auto max-w-3xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-violet-400">
            <span className="h-2 w-2 rounded-full bg-violet-400 motion-safe:animate-pulse" />
            Developer&apos;s Note
          </div>

          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
            The best is yet to{" "}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              compile.
            </span>
          </h2>

          <p className="mt-6 text-sm leading-relaxed text-zinc-400 sm:text-base">
            This portfolio is a work in progress.
            <br />
            New projects are loading. Bugs are being negotiated with.
          </p>

          <div className="mt-8 inline-flex items-center gap-2 font-mono text-xs text-zinc-500">
            <span className="text-emerald-400">●</span>
            STATUS: CONTINUOUSLY EVOLVING
            <span className="text-violet-400 motion-safe:animate-pulse">
              _
            </span>
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-sm text-zinc-500">
          <p>© 2026 Shaik Shoaib Ahmed. All rights reserved.</p>
          <p>Built with Next.js, Tailwind CSS & Motion.</p>
        </div>
      </footer>

      {/* RAG SCREENSHOT GALLERY */}
      <AnimatePresence>
        {galleryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/95 p-4 backdrop-blur-xl sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="RAG project screenshots"
          >
            <div className="my-auto flex w-full max-w-6xl flex-col gap-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-violet-400">
                    RAG DOCUMENT Q&A
                  </p>

                  <h3 className="mt-2 text-xl font-semibold sm:text-2xl">
                    {ragScreenshots[activeScreenshot].title}
                  </h3>

                  <p className="mt-2 text-sm text-zinc-400">
                    {ragScreenshots[activeScreenshot].description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setGalleryOpen(false)}
                  className="shrink-0 rounded-full border border-white/20 bg-white/10 p-3 transition hover:bg-white/20"
                  aria-label="Close gallery"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#11111a]">
                <img
                  src={ragScreenshots[activeScreenshot].src}
                  alt={ragScreenshots[activeScreenshot].title}
                  className="max-h-[60vh] w-full object-contain"
                />
              </div>

              <div className="flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => changeScreenshot(-1)}
                  className="rounded-full border border-white/20 p-3 transition hover:bg-white/10"
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft size={20} />
                </button>

                <div className="flex items-center gap-3">
                  {ragScreenshots.map((screenshot, index) => (
                    <button
                      key={screenshot.src}
                      type="button"
                      onClick={() => setActiveScreenshot(index)}
                      className={`h-2.5 rounded-full transition-all ${
                        index === activeScreenshot
                          ? "w-8 bg-violet-400"
                          : "w-2.5 bg-zinc-600 hover:bg-zinc-400"
                      }`}
                      aria-label={`View screenshot ${index + 1}`}
                      aria-current={index === activeScreenshot ? "true" : undefined}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => changeScreenshot(1)}
                  className="rounded-full border border-white/20 p-3 transition hover:bg-white/10"
                  aria-label="Next screenshot"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              <p className="text-center text-xs text-zinc-500">
                {activeScreenshot + 1} of {ragScreenshots.length} screenshots
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
