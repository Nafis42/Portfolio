import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    index: "01",
    category: "REAL-TIME",
    year: "2025",
    title: "Talkio",
    description:
      "Full-stack real-time chat application using MERN + Socket.IO with <100ms latency. Eliminated polling, reducing API requests by 60%.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO", "Zustand"],
    liveLink: "https://chatapp-frontend-iul7.onrender.com/",
    githubLink: "https://github.com/Nafis42/ChatApp",
  },
  {
    index: "02",
    category: "E-COMMERCE",
    year: "2025",
    title: "Trendify",
    description:
      "Full-stack shopping platform with Stripe payments, Redis caching (90% fewer DB calls), and admin dashboard with real-time analytics.",
    tags: ["React.js", "Node.js", "Redis", "Stripe", "MongoDB", "JWT"],
    liveLink: "https://trendify-61qy.onrender.com/",
    githubLink: "https://github.com/Nafis42/Trendify",
  },
  {
    index: "03",
    category: "Portfolio",
    year: "2025",
    title: " Portfolio",
    description:
      "A modern and responsive portfolio website built to showcase my projects, skills, and experience as a web developer.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Redux"],
    liveLink: "https://portfolio-three-theta-vn0hsywwjt.vercel.app/",
    githubLink: "https://github.com/Nafis42/Portfolio",
  },
  {
    index: "04",
    category: "FULLSTACK",
    year: "2025",
    title: " e-Raktkosh",
    description:
      "Full-stack web application to manage blood donations, requests, and inventory using the MERN stack.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Redux"],
    liveLink: "",
    githubLink: "https://github.com/Nafis42/Shop",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.2, 0, 0, 1] as const } },
};

const ProjectsSection = () => {
  return (
    <section className="px-4 md:px-8 py-24 md:py-32" id="work">
      <div className="mb-12">
        <span className="font-mono text-xs text-muted-foreground tracking-wider">
          // SELECTED WORK
        </span>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {projects.map((project) => (
          <motion.div key={project.index} variants={item}>
            <ProjectCard {...project} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default ProjectsSection;
