"use client";

import Link from "next/link";
import { projects as allProjects } from "./data/projects";
import Image from "next/image";

import { 
  SiReact, SiNextdotjs, SiVuedotjs, SiTypescript, SiTailwindcss, SiBootstrap, SiBulma,
  SiNodedotjs, SiExpress, SiLaravel, SiPhp, SiPython,
  SiMysql, SiPostgresql, SiMongodb, SiSqlite, SiSupabase, SiFirebase,
  SiFigma
} from "react-icons/si";



import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useInView } from "framer-motion";
import {
  Menu,
  X,
  Moon,
  BookOpen,
  Sun,
  ArrowUpRight,
  Code,
  Megaphone,
  Film,
  Lightbulb,
  Database,
  Server,
  Layout,
  Wrench,
  Mail,
  Download,
  ArrowUp,
  Users,
  Briefcase,
  GraduationCap,
  Search,
  PenTool,
  TestTube,
  Rocket,
  RefreshCw,
  Star,
  Quote,
  ArrowRight,
  ChevronDown,
  Sparkles,
  MapPin,
  BarChart,
  Palette,
  Clapperboard,
  FileText,
  Calendar,
  Coffee,
  Cpu,
  GitBranch,
  MessageSquare,
} from "lucide-react";

// --- Custom Brand Icons ---
const GithubIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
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
const LinkedinIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// --- Animation Variants ---
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};
const fadeLeft = {
  hidden: { opacity: 0, x: -30 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};
const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
};

// --- Helper: Animated Counter ---
const Counter = ({ to, suffix = "" }: { to: number; suffix?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let startTime = Date.now();
      const duration = 2000;
      const timer = setInterval(() => {
        let progress = Math.min((Date.now() - startTime) / duration, 1);
        setCount(Math.floor(progress * to));
        if (progress === 1) clearInterval(timer);
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, to]);

  return (
    <div ref={ref}>
      {count}
      {suffix}
    </div>
  );
};

// --- Layout Components ---

const Navbar = ({
  darkMode,
  setDarkMode,
}: {
  darkMode: boolean;
  setDarkMode: (v: boolean) => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const links = ["About", "Services", "Projects", "Experience", "Contact"];

  return (
    <nav className="fixed top-0 w-full z-50 bg-offwhite/80 dark:bg-navy/80 backdrop-blur-xl border-b border-slatey/10">
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 h-[2px] bg-accent z-50 w-full origin-left"
      />
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <a
          href="#"
          className="font-display font-bold text-xl tracking-tight flex items-center gap-2"
        >
          <span className="w-8 h-8 bg-accent text-white rounded-lg flex items-center justify-center text-sm">
            J
          </span>
          ABDENBI Juba
        </a>
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm text-slatey hover:text-accent transition-colors magnetic-underline"
            >
              {link}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-lg hover:bg-slatey/10 transition-colors"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-slatey/10 transition-colors"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-offwhite dark:bg-navy border-t border-slatey/10"
          >
            <div className="flex flex-col p-6 gap-4">
              {links.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="text-lg text-slatey hover:text-accent"
                >
                  {link}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const BackToTop = () => (
  <motion.a
    href="#home"
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: 1 }}
    className="fixed bottom-8 right-8 p-3 rounded-full bg-accent text-white shadow-lg hover:bg-accent/90 transition-colors z-40"
  >
    <ArrowUp size={20} />
  </motion.a>
);

// --- Section Components ---

const Hero = () => (
  <section
    id="home"
    className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16"
  >
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 bg-success/10 rounded-full blur-3xl"
        animate={{ y: [0, -40, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />
    </div>

    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
      <motion.div initial="hidden" animate="show" variants={fadeUp}>
        {/* <div className="flex items-center gap-3 mb-6">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
          </span>
          <span className="text-sm font-medium text-slatey">Available for Freelance Projects</span>
        </div> */}
        <h1 className="font-display text-5xl md:text-7xl font-bold leading-[1.1] mb-6 tracking-tight">
          Building digital products from{" "}
          <span className="text-accent">idea to impact.</span>
        </h1>
        <p className="text-lg text-slatey mb-8 max-w-xl leading-relaxed">
          {/* I am a Junior Developer, Digital Marketing and Educator. I help startups and businesses transform concepts into scalable, meaningful digital experiences. */}
          Creative, analytical, and critical thinker with strong programming
          fundamentals and excellent problem solving abilities.
        </p>
        <div className="flex flex-wrap gap-4 mb-12">
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-xl text-sm font-medium flex items-center gap-2 bg-accent text-white hover:bg-accent/90 transition-colors shadow-md shadow-accent/20"
          >
            View Projects <ArrowUpRight size={16} />
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-xl text-sm font-medium flex items-center gap-2 bg-transparent border border-slatey/30 hover:border-accent hover:text-accent transition-colors"
          >
            Contact Me
          </motion.a>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-slatey">
          <span className="flex items-center gap-2">
            <MapPin size={14} /> Remote / Worldwide
          </span>
          <span className="flex items-center gap-2">
            <Calendar size={14} /> 1 Year Experience
          </span>
          <div className="flex gap-3">
            <a
              href="https://github.com/JubaKawazaki"
              className="hover:text-accent transition-colors"
            >
              <GithubIcon />
            </a>
            <a
              href="https://www.linkedin.com/in/juba-abdenbi-66765b2b1/"
              className="hover:text-accent transition-colors"
            >
              <LinkedinIcon />
            </a>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative hidden md:block"
      >
        {/* Glow effect behind the card */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-success/20 rounded-3xl blur-2xl"></div>

        {/* The Code Editor Card */}
        <motion.div
          className="relative w-full max-w-md ml-auto bg-[#0F172A] rounded-2xl shadow-2xl border border-slatey/20 overflow-hidden font-mono text-sm"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Editor Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#1E293B] border-b border-slatey/20">
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full bg-red-400"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
              <span className="w-3 h-3 rounded-full bg-green-400"></span>
            </div>
            <span className="text-xs text-slatey font-sans">developer.tsx</span>
          </div>

          {/* Code Content */}
          <div className="p-5 leading-relaxed text-slate-300">
            <pre className="whitespace-pre-wrap">
              <span className="text-purple-400">const</span>{" "}
              <span className="text-blue-400">developer</span> = {"{"}
              <span className="text-cyan-400">name</span>:{" "}
              <span className="text-green-400">'ABDENBI Juba'</span>,
              <span className="text-cyan-400">role</span>:{" "}
              <span className="text-green-400">
                'Web Dev & Content Creator'
              </span>
              ,<span className="text-cyan-400">stack</span>: [
              <span className="text-green-400">'Laravel'</span>,{" "}
              <span className="text-green-400">'Node.js'</span>,{" "}
              <span className="text-green-400">'React'</span>],
              <span className="text-cyan-400">available</span>:{" "}
              <span className="text-orange-400">true</span>,
              <span className="text-cyan-400">solve</span>:{" "}
              <span className="text-purple-400">async</span> (idea) {"=>"} {"{"}
              <span className="text-purple-400">const</span> plan ={" "}
              <span className="text-purple-400">await</span>{" "}
              <span className="text-blue-400">consult</span>(idea);
              <span className="text-purple-400">return</span>{" "}
              <span className="text-blue-400">build</span>(plan);{" "}
              <span className="text-slate-500">// 🚀 idea to impact</span>
              {"}"}
              {"}"};
            </pre>
          </div>
        </motion.div>

        {/* Floating UI Badge */}
        <motion.div
          className="absolute -bottom-6 -left-6 bg-white dark:bg-navy p-4 rounded-2xl shadow-xl border border-slatey/10 flex items-center gap-3"
          animate={{ y: [0, 10, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
        >
          <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center text-success">
            <Sparkles size={20} />
          </div>
          <div>
            <p className="text-sm font-bold text-navy dark:text-white font-sans">
              Available for Work
            </p>
            <p className="text-xs text-slatey font-sans">
              Let's build something
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="py-32 max-w-7xl mx-auto px-6">
    <div className="grid md:grid-cols-3 gap-12">
      <motion.div
        variants={fadeLeft}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="md:col-span-1"
      >
        <h2 className="font-display text-4xl font-bold mb-4">The Story</h2>
        <p className="text-accent font-medium">More than a developer.</p>
      </motion.div>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="md:col-span-2 space-y-6 text-lg text-slatey leading-relaxed"
      >
        <p>
          My journey didn&apos;t start with just code; it started with a
          curiosity for how things work and a desire to communicate ideas
          effectively. I realized early on that building a great product
          requires more than just writing clean code—it requires understanding
          the business, the user, and the message.
        </p>
        <p>
          I bridge the gap between engineering and marketing. As a Junior
          Web-Developer, I build robust, scalable applications. As a Beginner
          Digital Marketer and Content Creator, I ensure those applications
          reach the right audience and communicate value clearly. As an
          Educator, I refine my own understanding by breaking down complex
          topics into simple concepts.
        </p>
        <p>
          This multidisciplinary approach allows me to see the bigger picture. I
          don&apos;t just deliver a website or an app; I deliver a complete
          digital solution designed to create impact.
        </p>
      </motion.div>
    </div>
  </section>
);

const Services = () => {
  const services = [
    {
      icon: Code,
      title: "Web Development",
      problem: "Need a robust web app?",
      solution:
        "Custom web apps, REST APIs, and dashboards built with modern frameworks.",
      tech: ["Next.js", "React", "Laravel"],
    },
    {
      icon: Megaphone,
      title: "Digital Marketing",
      problem: "Struggling to reach users?",
      solution:
        "Content strategy, branding, and social media planning to grow your audience.",
      tech: ["SEO", "Analytics", "Branding"],
    },
    {
      icon: Film,
      title: "Content Creation",
      problem: "Need engaging media?",
      solution:
        "Video scripts, educational content, and visual storytelling that captivates.",
      tech: ["Scripting", "CapCut", "Ideathon"],
    },
    {
      icon: Lightbulb,
      title: "Technical Consulting",
      problem: "Unsure where to start?",
      solution:
        "Transforming your ideas into realistic technical solutions before development begins.",
      tech: ["Architecture", "UI/UX", "Strategy"],
    },
  ];

  return (
    <section id="services" className="py-32 bg-slatey/5">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="max-w-2xl mb-16"
        >
          <h2 className="font-display text-4xl font-bold mb-4">What I Do</h2>
          <p className="text-slatey text-lg">
            Comprehensive solutions to take your idea from concept to reality,
            seamlessly bridging technology and audience.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="p-8 bg-white dark:bg-navy/50 border border-slatey/10 rounded-3xl shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-6 text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                <s.icon size={28} />
              </div>
              <h3 className="font-display text-2xl font-bold mb-2">
                {s.title}
              </h3>
              <p className="text-sm text-accent mb-4 font-medium">
                {s.problem}
              </p>
              <p className="text-slatey text-sm mb-6 min-h-[60px]">
                {s.solution}
              </p>
              <div className="flex flex-wrap gap-2">
                {s.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 text-xs font-medium bg-slatey/10 rounded-md"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Web App", "Marketing", "Education"];

  // Use the imported data
  const filteredProjects =
    filter === "All"
      ? allProjects
      : allProjects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-32 max-w-7xl mx-auto px-6">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8"
      >
        <div>
          <h2 className="font-display text-4xl font-bold mb-4">
            Featured Work
          </h2>
          <p className="text-slatey text-lg max-w-xl">
            A selection of products I&apos;ve designed, built, and marketed.
          </p>
        </div>
        {/* <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 text-sm rounded-full transition-colors ${filter === f ? "bg-accent text-white" : "bg-slatey/10 text-slatey hover:bg-slatey/20"}`}
            >
              {f}
            </button>
          ))}
        </div> */}
      </motion.div>

      <motion.div layout className="grid md:grid-cols-2 gap-8">
        <AnimatePresence>
          {filteredProjects.map((p) => (
            <motion.div
              key={p.title}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="bg-white dark:bg-navy/50 border border-slatey/10 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all group"
            >
              <div className="relative h-56 bg-slatey/5 dark:bg-navy/20 overflow-hidden flex items-center justify-center">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-display text-2xl font-bold">{p.title}</h3>
                  <span className="px-3 py-1 text-xs bg-success/10 text-success rounded-full">
                    {p.role}
                  </span>
                </div>
                <p className="text-slatey mb-6">{p.excerpt}</p>
                <div className="mb-6 p-4 bg-slatey/5 rounded-xl">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slatey/70 mb-1">
                    Results
                  </h4>
                  <p className="text-sm">{p.results}</p>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 text-xs font-medium bg-slatey/10 rounded-md"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  {/* <button className="flex items-center gap-2 text-sm font-medium text-accent hover:underline">Live Demo <ArrowUpRight size={14} /></button>
                  <button className="flex items-center gap-2 text-sm font-medium text-slatey hover:text-accent"><GithubIcon /> Code</button> */}

                  <Link
                    href={`/projects/${p.slug}`}
                    className="flex items-center gap-2 text-sm font-medium text-slatey hover:text-accent"
                  >
                    Case Study <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};
const Stats = () => (
  <section className="py-20 bg-accent text-white">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
      {[
        {
          value: 16,
          suffix: "+",
          label: "Projects Completed",
          icon: Briefcase,
        },
        { value: 10, suffix: "+", label: "Technologies", icon: Cpu },
        { value: 7, suffix: "+", label: "Marketing Events", icon: Megaphone },
        { value: 384, suffix: "+", label: "Coffee Cups", icon: Coffee },
      ].map((s, i) => (
        <motion.div
          key={i}
          variants={scaleIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex flex-col items-center"
        >
          <s.icon className="mb-2 opacity-80" size={24} />
          <h3 className="font-display text-4xl md:text-5xl font-bold mb-1">
            <Counter to={s.value} suffix={s.suffix} />
          </h3>
          <p className="text-sm opacity-80">{s.label}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

const Skills = () => {
  const categories = [
    { 
      title: "Frontend", 
      icon: Layout, 
      skills: [
        { name: "React", icon: SiReact, color: "#61DAFB" },
        { name: "Next.js", icon: SiNextdotjs, color: "currentColor" }, // Adapts to bg
        { name: "Vue.js", icon: SiVuedotjs, color: "#42B883" },
        { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
        { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
        { name: "Bootstrap", icon: SiBootstrap, color: "#7952B3" },
        { name: "BulmaCSS", icon: SiBulma, color: "#00D1B2" }
      ] 
    },
    { 
      title: "Backend", 
      icon: Server, 
      skills: [
        { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
        { name: "Express", icon: SiExpress, color: "currentColor" }, // Adapts to bg
        { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
        { name: "REST APIs", icon: Code, color: "#8B5CF6" },
        { name: "PHP", icon: SiPhp, color: "#777BB4" },
        { name: "Python", icon: SiPython, color: "#3776AB" }
      ] 
    },
    { 
      title: "Database", 
      icon: Database, 
      skills: [
        { name: "MySQL", icon: SiMysql, color: "#4479A1" },
        { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
        { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
        { name: "SQLite", icon: SiSqlite, color: "#003B57" },
        { name: "Supabase", icon: SiSupabase, color: "#3FCF8E" },
        { name: "Firebase", icon: SiFirebase, color: "#FFCA28" }
      ] 
    },
    { 
      title: "Content & Marketing", 
      icon: Wrench, 
      skills: [
        { name: "Figma", icon: SiFigma, color: "#F24E1E" },
        { name: "SEO", icon: Search, color: "#10B981" },
        { name: "CapCut", icon: Film, color: "#F59E0B" },
        { name: "Analytics", icon: BarChart, color: "#F59E0B" },
        { name: "DaVinci Resolve", icon: Clapperboard, color: "#EF4444" },
        { name: "Canva", icon: Palette, color: "#00C4CC" },
        { name: "Scripting", icon: FileText, color: "#8B5CF6" }
      ] 
    }
  ];

  return (
    <section id="skills" className="py-32 max-w-7xl mx-auto px-6">
      <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-16">
        <h2 className="font-display text-4xl font-bold mb-4">Technical Arsenal</h2>
        <p className="text-slatey text-lg">Tools I used to bring ideas to life.</p>
      </motion.div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat, i) => (
          <motion.div 
            key={cat.title} 
            variants={fadeUp} 
            initial="hidden" 
            whileInView="show" 
            viewport={{ once: true }} 
            transition={{ delay: i * 0.1 }} 
            className="p-8 rounded-3xl border border-slatey/10 bg-white dark:bg-navy/50 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-6">
              <cat.icon className="text-accent" size={24} />
              <h3 className="font-display text-xl font-bold">{cat.title}</h3>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {cat.skills.map((skill, idx) => (
                <motion.div 
                  key={idx} 
                  whileHover={{ y: -3, scale: 1.05 }}
                  className="flex items-center gap-2 px-3 py-2 bg-slatey/5 dark:bg-slatey/10 rounded-xl border border-slatey/10 transition-colors hover:border-accent/50"
                >
                  {/* The icon inherits currentColor if set, making it visible on dark and light */}
                  <skill.icon style={{ color: skill.color }} size={18} className="shrink-0" />
                  <span className="text-sm font-medium text-navy dark:text-offwhite">{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
const Experience = () => {
  const [expanded, setExpanded] = useState<number | null>(0);
  const experiences = [
    { 
      icon: Briefcase, 
      title: "Freelance: Web Dev, Content & Tutoring", 
      time: "2024 - Present", 
      desc: "Worked as a Junior Web Developer at Arimaide while managing freelance projects. I provide content creation services, university tutoring, and exam preparation courses, bridging the gap between technical development and education." 
    },
    { 
      icon: Users, 
      title: "Mentor & Trainer", 
      time: "GDSC - M'Hamed Bougara University", 
      desc: "Mentored participants through practical exercises and real-world projects at the Google Developer Student Club. Fostered a collaborative learning environment, delivered workshops on marketing strategies and digital tools, and provided academic support across multiple university modules." 
    },
    { 
      icon: Code, 
      title: "Web Developer (Master's Project)", 
      time: "Saidal, Gué de Constantine", 
      desc: "Developed a user-friendly Document Management System (DMS) as part of my Master's graduation project. Focused on streamlining internal document workflows and ensuring secure, organized access for the pharmaceutical group." 
    },
    { 
      icon: Megaphone, 
      title: "Marketing Manager (Founding Member)", 
      time: "GDSC - M'Hamed Bougara University", 
      desc: "Founding member of the Google Developer Student Club at the University of Boumerdès. Designed and delivered training sessions on communication strategies, marketing, and multimedia. Organized workshops and conferences covering marketing fundamentals and software development." 
    },
    { 
      icon: Server, 
      title: "Web Developer (Bachelor's Project)", 
      time: "Saidal, Gué de Constantine", 
      desc: "Developed a Human Resources Management System to improve recruitment and internship administration processes within the SAIDAL Group. Built as a graduation project for my Bachelor's degree, focusing on efficient data management and user-friendly HR workflows." 
    }
  ];

  return (
    <section id="experience" className="py-32 bg-slatey/5">
      <div className="max-w-4xl mx-auto px-6">
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="font-display text-4xl font-bold mb-16 text-center">Journey & Experience</motion.h2>
        <div className="space-y-8 border-l-2 border-slatey/20 pl-8">
          {experiences.map((exp, i) => (
            <motion.div key={i} variants={fadeLeft} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="relative">
              <div className="absolute -left-[42px] p-3 bg-white dark:bg-navy rounded-full text-accent border-2 border-accent/20">
                <exp.icon size={20} />
              </div>
              <div className="bg-white dark:bg-navy/50 p-6 rounded-2xl shadow-sm border border-slatey/10 cursor-pointer transition-colors hover:border-accent/30" onClick={() => setExpanded(expanded === i ? null : i)}>
                <div className="flex justify-between items-center">
                  <h3 className="font-display text-xl font-bold">{exp.title}</h3>
                  <span className="text-xs text-slatey bg-slatey/10 px-3 py-1 rounded-full whitespace-nowrap ml-4">{exp.time}</span>
                </div>
                <AnimatePresence>
                  {expanded === i && (
                    <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="text-slatey mt-4 overflow-hidden">
                      {exp.desc}
                    </motion.p>
                  )}
                </AnimatePresence>
                <ChevronDown className={`mt-2 transition-transform ${expanded === i ? "rotate-180" : ""} text-slatey`} size={16} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// const Process = () => {
//   const steps = [
//     { icon: Search, title: "Discovery", desc: "Understanding business needs." },
//     { icon: GitBranch, title: "Research", desc: "Analyzing market & users." },
//     { icon: PenTool, title: "Design", desc: "Crafting user experiences." },
//     { icon: Code, title: "Develop", desc: "Implementing robust apps." },
//     { icon: TestTube, title: "Testing", desc: "Ensuring quality & security." },
//     { icon: Rocket, title: "Launch", desc: "Delivering polished products." },
//     { icon: RefreshCw, title: "Improve", desc: "Continuous improvement." },
//   ];
//   return (
//     <section className="py-32 max-w-7xl mx-auto px-6">
//       <motion.h2
//         variants={fadeUp}
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true }}
//         className="font-display text-4xl font-bold mb-16 text-center"
//       >
//         Development Process
//       </motion.h2>
//       <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
//         {steps.map((step, i) => (
//           <motion.div
//             key={i}
//             variants={fadeUp}
//             initial="hidden"
//             whileInView="show"
//             viewport={{ once: true }}
//             transition={{ delay: i * 0.1 }}
//             className="text-center p-4"
//           >
//             <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white dark:bg-navy/50 border border-slatey/10 flex items-center justify-center text-accent shadow-sm hover:scale-110 transition-transform">
//               <step.icon size={24} />
//             </div>
//             <h4 className="font-bold text-sm mb-1">{step.title}</h4>
//             <p className="text-xs text-slatey">{step.desc}</p>
//           </motion.div>
//         ))}
//       </div>
//     </section>
//   );
// };

const Philosophy = () => (
  <section className="py-32 max-w-5xl mx-auto px-6 text-center">
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <Sparkles className="text-warmorange mx-auto mb-6" size={48} />
      <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight mb-8 italic">
        "Technology should solve real problems, not create unnecessary
        complexity."
      </h2>
      <p className="text-xl text-slatey max-w-2xl mx-auto">
        Every successful project begins with understanding people before writing
        code.
      </p>
    </motion.div>
  </section>
);

const Contact = () => (
  <section id="contact" className="py-32 max-w-7xl mx-auto px-6">
    <div className="gap-16 items-center">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
          Let&apos;s build something great.
        </h2>
        <p className="text-slatey text-lg mb-8">
          Have a project in mind or just want to say hi? Feel free to reach out.
          I&apos;m always open to discussing new ideas.
        </p>
        <div className="space-y-4">
          <a
            href="mailto:juba.abdenbi@gmail.com"
            className="flex items-center gap-4 text-lg hover:text-accent transition-colors"
          >
            <Mail /> juba.abdenbi@gmail.com
          </a>
          <a
            href="https://github.com/JubaKawazaki"
            className="flex items-center gap-4 text-lg hover:text-accent transition-colors"
          >
            <GithubIcon /> github.com/JubaKawazaki
          </a>
          <a
            href="https://www.linkedin.com/in/juba-abdenbi-66765b2b1/"
            className="flex items-center gap-4 text-lg hover:text-accent transition-colors"
          >
            <LinkedinIcon /> linkedin.com/in/juba-abdenbi-66765b2b1/
          </a>
          <a
            href="https://drive.google.com/file/d/1y_bH02nO5x-qLkeGOiM2YyXlW3NT2Cr_/view?usp=sharing"
            className="flex items-center gap-4 text-lg hover:text-accent transition-colors"
          >
            <Download /> Download Resume(CV)
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 border-t border-slatey/10">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
      <p className="text-slatey text-sm">
        © 2024 Juba Abdenbi. Designed & Built with passion.
      </p>
      <div className="flex gap-6">
        <a
          href="https://github.com/JubaKawazaki"
          className="text-slatey hover:text-accent transition-colors"
        >
          <GithubIcon />
        </a>
        <a
          href="https://www.linkedin.com/in/juba-abdenbi-66765b2b1/"
          className="text-slatey hover:text-accent transition-colors"
        >
          <LinkedinIcon />
        </a>
        <a
          href="mailto:juba.abdenbi@gmail.com"
          className="text-slatey hover:text-accent transition-colors"
        >
          <Mail size={18} />
        </a>
      </div>
    </div>
  </footer>
);

// --- Main Page Export ---

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  return (
    <main className="relative">
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <BackToTop />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Stats />
      <Skills />
      <Experience />
      {/* <Process /> */}
      <Philosophy />
      <Contact />
      <Footer />
    </main>
  );
}
