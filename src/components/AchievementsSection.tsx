import { motion } from "framer-motion";

const achievements = [
  {
    title: "500+ DSA Problems",
    description: "Solved across LeetCode, CodeChef, and Codeforces platforms.",
    detail: "LeetCode 1738 · CodeChef 3★ 1628 · Codeforces 1362",
  },
  {
    title: "Hackfest 2025 → Rank 4",
    description: "Annual hackathon at IIT (ISM) Dhanbad. Built an innovative software solution under time constraints.",
    detail: "IIT DHANBAD",
  },
  {
    title: "Winter of Code 6.0 → Finalist",
    description: "Web Development Division. Month-long hackathon by IIT (ISM) Cyberlabs, top 50 out of 400+.",
    detail: "CYBERLABS, IIT ISM",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.2, 0, 0, 1] as const } },
};

const AchievementsSection = () => {
  return (
    <section className="px-4 md:px-8 py-24 md:py-32 border-t border-border" id="achievements">
      <div className="mb-12">
        <span className="font-mono text-xs text-muted-foreground tracking-wider">
          // ACHIEVEMENTS & CP
        </span>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="space-y-0"
      >
        {achievements.map((a, i) => (
          <motion.div
            key={i}
            variants={item}
            className="border-b border-border py-8"
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-3">
              <h3 className="text-lg font-medium">{a.title}</h3>
              <span className="font-mono text-xs text-primary shrink-0">
                {a.detail}
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-2xl">
              {a.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default AchievementsSection;
