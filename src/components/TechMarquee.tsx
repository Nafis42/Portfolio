const technologies = [
  "React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO", "Redis",
  "C++", "JavaScript", "Python", "SQL", "Tailwind CSS", "Zustand",
  "Redux Toolkit", "JWT", "Stripe", "Git", "Firebase", "Postman",
];

const TechMarquee = () => {
  return (
    <section className="border-y border-border py-4 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...technologies, ...technologies].map((tech, i) => (
          <span
            key={i}
            className="font-mono text-xs text-muted-foreground mx-6 uppercase tracking-wider"
          >
            {tech}
          </span>
        ))}
      </div>
    </section>
  );
};

export default TechMarquee;
