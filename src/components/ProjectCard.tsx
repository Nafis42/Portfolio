import { motion } from "framer-motion";

interface ProjectCardProps {
  index: string;
  category: string;
  year: string;
  title: string;
  description: string;
  tags: string[];
  liveLink?: string;
  githubLink?: string;
}

const ProjectCard = ({
  index,
  category,
  year,
  title,
  description,
  tags,
  liveLink,
  githubLink,
}: ProjectCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
    >
      <div className="group block border border-border bg-card/50 p-6 transition-colors hover:border-foreground/30">
        <div className="flex justify-between items-start mb-8">
          <span className="font-mono text-xs text-muted-foreground uppercase">
            {index} // {category}
          </span>
          <span className="font-mono text-xs text-primary">{year}</span>
        </div>
        <h3 className="text-xl md:text-2xl font-medium mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm mb-6 max-w-[30ch] leading-relaxed">
          {description}
        </p>
        <div className="flex gap-2 flex-wrap mb-6">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-mono px-2 py-1 border border-border text-muted-foreground uppercase"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex gap-3 flex-wrap">
          {liveLink && (
            <a
              href={liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Link
            </a>
          )}
          {githubLink && (
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-border px-4 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-foreground/50 hover:text-foreground"
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
