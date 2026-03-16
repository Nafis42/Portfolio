import { motion } from "framer-motion";

const skills = [
  { category: "LANGUAGES", items: ["C++", "JavaScript", "Python", "SQL", "HTML/CSS"] },
  { category: "FRAMEWORKS", items: ["React.js", "Node.js", "Express.js", "Tailwind CSS", "Socket.IO"] },
  { category: "STATE & AUTH", items: ["Zustand", "Redux Toolkit", "JWT", "Mongoose"] },
  { category: "DATABASES", items: ["MongoDB", "SQL", "Firebase", "Upstash Redis"] },
  { category: "TOOLS", items: ["Git", "GitHub", "Postman", "Render", "Cursor"] },
  { category: "CONCEPTS", items: ["DSA", "Operating Systems", "OOPs", "DBMS"] },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.2, 0, 0, 1] as const } },
};

const SkillsSection = () => {
  return (
    <section className="px-4 md:px-8 py-24 md:py-32 border-t border-border" id="skills">
      <div className="mb-12">
        <span className="font-mono text-xs text-muted-foreground tracking-wider">
          // TECHNICAL SPECS
        </span>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {skills.map((group) => (
          <motion.div
            key={group.category}
            variants={item}
            className="border border-border p-5"
          >
            <span className="font-mono text-[10px] text-primary tracking-wider block mb-4">
              {group.category}
            </span>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="text-xs font-mono text-muted-foreground"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default SkillsSection;
