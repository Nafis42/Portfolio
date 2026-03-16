import { motion } from "framer-motion";
import { toast } from "sonner";

const ContactSection = () => {
  const copyEmail = () => {
    navigator.clipboard.writeText("nafishussain17dmk@gmail.com");
    toast("Email copied to clipboard", {
      className: "font-mono text-xs",
    });
  };

  return (
    <section className="px-4 md:px-8 py-24 md:py-32 border-t border-border" id="contact">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] as const }}
      >
        <span className="font-mono text-xs text-muted-foreground tracking-wider block mb-12">
          // CONTACT
        </span>

        <h2 className="text-3xl md:text-5xl font-medium tracking-tighter mb-6">
          Let's build something.
        </h2>
        <p className="text-muted-foreground text-base leading-relaxed max-w-md mb-10">
          Currently looking for SWE internship and full-time opportunities.
          Open to full-stack, backend, and systems roles.
        </p>

        <div className="flex gap-4 flex-wrap">
          <button
            onClick={copyEmail}
            className="font-mono text-xs border border-border px-4 py-2 text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors cursor-pointer"
          >
            COPY EMAIL →
          </button>
          <a
            href="https://github.com/nafishussain"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs border border-border px-4 py-2 text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
          >
            GITHUB ↗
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
            href="tel:9798740309"
            className="font-mono text-xs border border-border px-4 py-2 text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
          >
            CALL →
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactSection;
