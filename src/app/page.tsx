
"use client";

import { motion } from "motion/react";
import {
  ArrowUpRight,
  ArrowDown,
  Download,
  Mail,
  MapPin,
  Code2,
  BrainCircuit,
  Database,
  Sparkles,
  ExternalLink,
} from "lucide-react";

const projects = [
  {
    number: "01",
    category: "GENERATIVE AI / RAG",
    title: "RAG Document Q&A",
    description:
      "Built a document intelligence system that answers questions from uploaded PDFs using semantic search, vector embeddings and local language models.",
    tags: ["Python", "Ollama", "Qwen", "ChromaDB"],
    link: "https://github.com/ssashoaib789-art/rag-document-qa",
    gradient: "from-violet-600/20 via-indigo-500/10 to-transparent",
    icon: BrainCircuit,
  },
  {
    number: "02",
    category: "MACHINE LEARNING",
    title: "Predictive Maintenance",
    description:
      "Developed an ML pipeline to process electrical motor sensor signals, extract statistical features and classify motor operating conditions.",
    tags: ["Python", "Scikit-learn", "Random Forest"],
    link: "",
    gradient: "from-cyan-600/20 via-blue-500/10 to-transparent",
    icon: Code2,
  },
  {
    number: "03",
    category: "APPLIED AI / HEALTHCARE",
    title: "Healthcare Intelligence System",
    description:
      "Created an intelligent healthcare analytics platform combining machine learning predictions, anomaly detection and interactive dashboards.",
    tags: ["Streamlit", "Python", "SQLite", "ML"],
    link: "",
    gradient: "from-emerald-600/20 via-teal-500/10 to-transparent",
    icon: Database,
  },
];

const skills = [
  {
    title: "AI & Machine Learning",
    items: ["Machine Learning", "PyTorch", "Scikit-learn", "Transformers"],
  },
  {
    title: "Generative AI",
    items: ["RAG", "LLMs", "Ollama", "Embeddings", "ChromaDB"],
  },
  {
    title: "Development",
    items: ["Python", "Flask", "Streamlit", "SQL", "Git"],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#08080b] text-white">
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 -z-0 h-[650px] w-[900px] max-w-full -translate-x-1/2 rounded-full bg-violet-700/[0.08] blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        {/* Navigation */}
        <nav className="flex items-center justify-between border-b border-white/[0.08] py-7">
          <a href="#" className="text-2xl font-bold tracking-[-0.07em]">
            shoaib<span className="text-violet-400">.</span>
          </a>

          <div className="hidden items-center gap-9 text-sm text-zinc-400 md:flex">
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
            className="flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm transition hover:border-violet-400"
          >
            Let's Talk <ArrowUpRight size={15} />
          </a>
        </nav>

        {/* Hero */}
        <section className="flex min-h-[85vh] flex-col justify-center py-24">
          <motion.div
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.7 }}
            variants={fadeUp}
          >
            <div className="mb-9 flex w-fit items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs text-zinc-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Open to AI Engineering Opportunities
              <Sparkles size={14} className="text-violet-400" />
            </div>

            <p className="mb-5 text-sm font-medium tracking-[0.2em] text-violet-400 uppercase">
              Hello, I'm Shoaib Ahmed
            </p>

            <h1 className="max-w-5xl text-[clamp(3.5rem,8vw,7.5rem)] leading-[1.05] font-semibold tracking-[-0.075em]">
              I build things
              <br />
              that <span className="bg-gradient-to-r from-violet-400 via-purple-300 to-indigo-400 bg-clip-text text-transparent">think.</span>
            </h1>

            <p className="mt-9 max-w-2xl text-lg leading-8 text-zinc-400 md:text-xl">
              AI Engineer & Python Developer building intelligent
              applications with Generative AI, machine learning,
              LLMs and retrieval-augmented generation.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="flex items-center gap-2 rounded-xl bg-violet-500 px-7 py-4 text-sm font-semibold transition hover:-translate-y-1 hover:bg-violet-400"
              >
                Explore My Work <ArrowUpRight size={18} />
              </a>

              <a
                href="/resume.pdf"
                download
                className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-7 py-4 text-sm font-medium transition hover:bg-white/10"
              >
                Download Resume <Download size={17} />
              </a>
            </div>
          </motion.div>

          <div className="mt-20 flex items-center gap-3 text-xs text-zinc-500">
            <ArrowDown size={15} />
            SCROLL TO EXPLORE
          </div>
        </section>

        {/* About */}
        <section id="about" className="border-t border-white/10 py-28">
          <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-violet-400">
            01 / ABOUT
          </p>

          <div className="grid gap-12 md:grid-cols-2">
            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
              Curious mind.
              <br />
              Builder at heart.
            </h2>

            <div className="space-y-6 text-lg leading-8 text-zinc-400">
              <p>
                I'm a 2026 B.Tech graduate from KL University,
                specializing in AI & ML within Electrical and
                Electronics Engineering.
              </p>

              <p>
                I enjoy turning complex problems into practical
                software, from building document-based AI assistants
                to developing predictive machine learning systems.
              </p>

              <div className="flex items-center gap-2 text-sm text-zinc-300">
                <MapPin size={16} className="text-violet-400" />
                Andhra Pradesh, India
              </div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="border-t border-white/10 py-28">
          <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-violet-400">
            02 / EXPERIENCE
          </p>

          <h2 className="mb-12 text-4xl font-semibold tracking-tight md:text-5xl">
            My journey so far.
          </h2>

          <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-7 md:p-10">
            <div className="flex flex-wrap items-start justify-between gap-5">
              <div>
                <h3 className="text-2xl font-semibold">
                  AI Engineer Intern
                </h3>
                <p className="mt-2 text-violet-400">
                  Quantum Algo Solutions
                </p>
              </div>

              <span className="rounded-full border border-white/10 px-4 py-2 text-xs text-zinc-400">
                Nov 2026 – Present
              </span>
            </div>

            <p className="mt-7 max-w-3xl leading-8 text-zinc-400">
              Working with Python and machine learning tools,
              preparing datasets, evaluating model outputs and
              documenting experiments in an AI engineering
              environment.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {["Python", "PyTorch", "Transformers", "ML"].map((item) => (
                <span
                  key={item}
                  className="rounded-md bg-white/5 px-3 py-1.5 text-xs text-zinc-400"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="border-t border-white/10 py-28">
          <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-violet-400">
            03 / SELECTED WORK
          </p>

          <h2 className="mb-5 text-4xl font-semibold tracking-tight md:text-5xl">
            Proof of work.
          </h2>

          <p className="mb-14 max-w-2xl text-zinc-400">
            A selection of projects exploring AI, machine learning,
            intelligent automation and practical problem solving.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => {
              const Icon = project.icon;

              return (
                <div
                  key={project.number}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-[#101014] transition duration-300 hover:-translate-y-1 hover:border-violet-500/40"
                >
                  <div
                    className={`flex h-48 items-center justify-center bg-gradient-to-br ${project.gradient}`}
                  >
                    <Icon
                      size={65}
                      strokeWidth={1}
                      className="text-white/60 transition duration-300 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-7">
                    <div className="mb-5 flex items-center justify-between">
                      <span className="text-xs tracking-widest text-violet-400">
                        {project.category}
                      </span>
                      <span className="text-xs text-zinc-600">
                        {project.number}
                      </span>
                    </div>

                    <h3 className="mb-4 text-2xl font-semibold">
                      {project.title}
                    </h3>

                    <p className="mb-7 leading-7 text-zinc-400">
                      {project.description}
                    </p>

                    <div className="mb-7 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/10 px-3 py-1.5 text-xs text-zinc-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium hover:text-violet-400"
                      >
                        View on GitHub <ExternalLink size={15} />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="border-t border-white/10 py-28">
          <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-violet-400">
            04 / EXPERTISE
          </p>

          <h2 className="mb-12 text-4xl font-semibold tracking-tight md:text-5xl">
            My toolkit.
          </h2>

          <div className="grid gap-5 md:grid-cols-3">
            {skills.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-7"
              >
                <h3 className="mb-7 text-lg font-semibold">
                  {group.title}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg bg-white/[0.06] px-3 py-2 text-xs text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-white/10 py-32">
          <p className="mb-6 text-xs font-semibold tracking-[0.2em] text-violet-400">
            05 / GET IN TOUCH
          </p>

          <h2 className="max-w-4xl text-5xl font-semibold leading-tight tracking-[-0.05em] md:text-7xl">
            Have something
            <br />
            in mind? <span className="text-violet-400">Let's talk.</span>
          </h2>

          <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-400">
            I'm open to opportunities in AI Engineering, Machine
            Learning and Python Development.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="https://github.com/ssashoaib789-art"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/15 px-6 py-3 text-sm transition hover:bg-white/10"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/shoaib-ahmed-eee-aiml/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/15 px-6 py-3 text-sm transition hover:bg-white/10"
            >
              LinkedIn ↗
            </a>

            <a
              href="mailto:YOUR_EMAIL@example.com"
              className="flex items-center gap-2 rounded-xl bg-violet-500 px-6 py-3 text-sm font-medium transition hover:bg-violet-400"
            >
              <Mail size={16} /> Email Me
            </a>
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-9 text-sm text-zinc-500">
          <span>© 2026 Shoaib Ahmed</span>
          <span>Designed & built with Next.js</span>
        </footer>
      </div>
    </main>
  );
}