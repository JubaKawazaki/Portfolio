export interface Project {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  role: string;
  tech: string[];
  results: string;
  image: string; // URL or path to the project image
  // Case Study specific details
  context: string;
  problem: string;
  solution: string;
  lessons: string;
}

export const projects: Project[] = [
  {
    slug: "educational-assessment-platform",
    title: "Educational Assessment Platform",
    category: "Web App",
    excerpt: "A secure platform allowing anonymous assessments while preserving student anonymity.",
    role: "Backend Developer",
    tech: ["Node.js","Next.js", "Express.js","React", "TypeScript", "MySQL", "EJS"],
    results: "Implemented secure Id's and temporary identity management.",
    image: "/images/arrimaide.png",
    context: "A multi-national startup needed a way to asses students without compromising privacy, but still required the ability to identify students in specific administrative scenarios for teacher to manage them.",
    problem: "The core challenge was building a system that was cryptographically anonymous to professors, but could be reverse-engineered for identity *only* under strict administrative authorization.",
    solution: "I architected a dual-layer authentication system and temporary session tokens. Student IDs were hashed and stored separately from assessment data, accessible only via a secure teacher-admin dashboard.",
    lessons: "Privacy by design isn't just a feature; it dictates the entire database architecture. I learned how to strictly separate identity from content at the query level."
  },
  {
    slug: "interactive-quiz-platform",
    title: "Interactive Quiz Platform",
    category: "Web App",
    excerpt: "Interactive learning with drag & drop, matching questions, and more.",
    role: "Frontend Developer",
    tech: ["Next.js", "React", "TypeScript", "mafs.dev", "TailwindCSS"],
    results: "Enhanced student engagement with smooth, interactive UI components.",
    image: "/images/quizer.png",
    context: "Modern e-learning platforms suffer from low engagement due to static, multiple-choice formats. The goal was to create a highly tactile quiz experience.",
    problem: "Rendering real-time quiz interactions and complex graphs without causing performance drops on mobile devices.",
    solution: "Leveraged React state management alongside mafs.dev to handle complex graph rendering off the main thread, ensuring 60fps interactions.",
    lessons: "DOM manipulation for complex animations is a bottleneck. I learned when to abstract visual logic entirely of relying on CSS or React state for rendering."
  },
  {
    slug: "saidal-document-employee-system",
    title: "Document & Employee Management System",
    category: "Web App",
    excerpt: "An integrated web application combining a secure and simple document management system with employee administration to streamline internal operations.",
    role: "Full-Stack Developer",
    tech: ["PHP MVC", "MySQL", "JavaScript", "Ajax", "JQuery", "Bootstrap"],
    results: "Centralized document storage and employee records, significantly reducing retrieval time and improving HR efficiency.",
    image: "/images/dashboard_dg.png",
    context: "As part of my Master's degree, I developed a web application for Saidal. The project was a unique merge of my Master's research on document management systems and my License (Bachelor's) degree project on employee management.",
    problem: "The existing internal processes relied heavily on physical documents and disconnected spreadsheets, leading to slow retrieval times, data duplication, and inefficient HR tracking. The challenge was to build a secure, unified platform that handled both sensitive corporate documents and personal employee records.",
    solution: "I architected an integrated system featuring role-based access control (RBAC). It included a secure document repository with versioning and categorization, linked directly to an employee management module that tracked departments, roles, and administrative histories.",
    lessons: "Merging two complex domains (HR and Document Management) taught me the importance of strict database normalization and designing scalable relational architectures. I also learned how to implement strict security policies to protect sensitive corporate and personal data."
  },
    {
    slug: "content-creation-and-strategy",
    title: "Content Creation & Digital Strategy",
    category: "Marketing",
    excerpt: "From short-form video ads to full visual identity systems, I help diverse clients communicate their ideas through engaging media.",
    role: "Content Creation",
    tech: ["Analytics", "Content Planning", "Video Editing", "Social Media Management", "Figma", "CapCut", "scripting", "thumbnail design", "shooting", "storyboarding"],
    results: "Delivered high-converting product ads, recomendations/tutorials, and brand identities that significantly boosted engagement across various platforms.",
    image: "/images/content.svg",
    context: "Content creation isn't one-size-fits-all. Across various industries—from startups needing visibility, to clients looking for vibrant social feeds, and businesses brands wanting high-converting product ads—I provide targeted, on-demand media solutions.",
    problem: "Clients often have great products but lack the time, skills, or structured strategy to produce consistent, high-quality media. Sometimes they need a single high-converting ad; other times, they need a complete visual identity and script framework for ongoing campaigns.",
    solution: "I adapt to the scope of the need. For one-off projects, I deliver punchy, conversion-focused video scripts and ad creatives. For broader needs, I build modular visual systems, empowering clients to scale their content output while maintaining a premium, cohesive aesthetic.",
    lessons: "Flexibility is the core of freelance content creation. I learned how to quickly assimilate different brand voices and technical domains to produce authentic, engaging content that resonates with the target audience."
  }
];