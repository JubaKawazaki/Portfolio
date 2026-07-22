"use client";

import Image from "next/image";

import { use } from "react";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { projects } from "@/app/data/projects";
// Note: If you moved GithubIcon/ArrowLeft to a ui folder, import them from there.
// For simplicity, we assume they are exported or re-imported from lucide.

import {
  ArrowLeft as ArrowLeftIcon,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

// Custom Github Icon (re-declared here for the isolated page)
const GithubIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="pt-32 pb-20 max-w-7xl mx-auto px-6"
    >
      {/* Back Button */}
      <motion.div variants={fadeUp} initial="hidden" animate="show">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-slatey hover:text-accent transition-colors mb-12 group"
        >
          <ArrowLeftIcon
            size={16}
            className="group-hover:-translate-x-1 transition-transform"
          />{" "}
          Back to All Projects
        </Link>
      </motion.div>

      {/* Hero Header */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="mb-16 max-w-4xl"
      >
        <span className="px-3 py-1 text-xs bg-accent/10 text-accent rounded-full font-medium mb-4">
          {project.category}
        </span>
        <h1 className="font-display text-4xl md:text-6xl font-bold mb-6 leading-tight">
          {project.title}
        </h1>
        <p className="text-xl text-slatey leading-relaxed">{project.excerpt}</p>
      </motion.div>

      {/* Mock Image Placeholder */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="relative w-full h-[400px] md:h-[500px] bg-slatey/5 dark:bg-navy/20 rounded-3xl mb-20 overflow-hidden border border-slatey/10 shadow-xl flex items-center justify-center"
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-contain p-6"
          priority
        />
      </motion.div>
      {/* Content Grid: Sticky Sidebar + Main Content */}
      <div className="grid md:grid-cols-3 gap-12">
        {/* Sticky Sidebar */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="md:col-span-1"
        >
          <div className="sticky top-32 space-y-8 p-6 bg-white dark:bg-navy/50 border border-slatey/10 rounded-2xl">
            <div>
              <h3 className="text-xs uppercase tracking-wider text-slatey/70 mb-2">
                My Role
              </h3>
              <p className="font-bold">{project.role}</p>
            </div>
            <div>
              <h3 className="text-xs uppercase tracking-wider text-slatey/70 mb-2">
                Technologies
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 text-xs font-medium bg-slatey/10 rounded-md"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xs uppercase tracking-wider text-slatey/70 mb-2">
                Results
              </h3>
              <p className="text-sm text-slatey">{project.results}</p>
            </div>
          </div>
        </motion.div>

        {/* Main Content (The Story) */}
        <div className="md:col-span-2 space-y-12">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <h2 className="font-display text-2xl font-bold mb-4 flex items-center gap-2">
              Context
            </h2>
            <p className="text-lg text-slatey leading-relaxed">
              {project.context}
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <h2 className="font-display text-2xl font-bold mb-4 flex items-center gap-2">
              The Problem
            </h2>
            <p className="text-lg text-slatey leading-relaxed">
              {project.problem}
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <h2 className="font-display text-2xl font-bold mb-4 flex items-center gap-2">
              The Solution
            </h2>
            <p className="text-lg text-slatey leading-relaxed">
              {project.solution}
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="p-8 bg-success/5 border border-success/20 rounded-2xl"
          >
            <h2 className="font-display text-2xl font-bold mb-4 flex items-center gap-2 text-success">
              <CheckCircle2 /> Lessons Learned
            </h2>
            <p className="text-lg text-slatey leading-relaxed">
              {project.lessons}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Footer CTA */}
      {/* <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-32 text-center p-16 bg-accent/5 rounded-3xl border border-accent/10">
        <h3 className="font-display text-3xl font-bold mb-4">Have a similar problem?</h3>
        <p className="text-slatey mb-8 max-w-md mx-auto">Let&apos;s collaborate to build a solution that drives real impact.</p>
        <Link href="/#contact" className="inline-flex px-6 py-3 rounded-xl text-sm font-medium bg-accent text-white hover:bg-accent/90 transition-colors">
          Start a Project
        </Link>
      </motion.div> */}
    </motion.main>
  );
}
