import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.2, 0, 0, 1] as const } },
};

const HeroSection = () => {
  return (
    <section className="min-h-[90vh] flex items-end pb-16 md:pb-32 px-4 md:px-8">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="w-full max-w-5xl"
      >
        <motion.div variants={item} className="flex items-center gap-3 mb-8">
          <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="font-mono text-xs text-primary tracking-wide">
            B.TECH '27 → IIT DHANBAD
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium tracking-tighter leading-[1.05] mb-6 max-w-4xl"
        >
          Software developer passionate about building high-performance full-stack applications.
        </motion.h1>

        <motion.p
          variants={item}
          className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-xl mb-10"
        >
          Third-year B.Tech student at IIT (ISM) Dhanbad. Focused on MERN stack,
          with strong interests in backend development and problem solving
        </motion.p>

        <motion.div variants={item} className="flex gap-4 flex-wrap">
          <a
            href="https://github.com/nafishussain"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs border border-border px-4 py-2 text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
          >
            GITHUB ↗
          </a>
          <a
            href="mailto:nafishussain17dmk@gmail.com"
            className="font-mono text-xs border border-border px-4 py-2 text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
          >
            EMAIL →
          </a>
          <a
            href="https://linkedin.com/in/nafishussain"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs border border-border px-4 py-2 text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
          >
            LINKEDIN ↗
          </a>
          <a
            href="/Nafis_Hussain_Resume.pdf"
            download
            className="font-mono text-xs border border-border px-4 py-2 text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
          >
            RESUME ↓
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
