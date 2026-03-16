import HeroSection from "@/components/HeroSection";
import TechMarquee from "@/components/TechMarquee";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import AchievementsSection from "@/components/AchievementsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="flex justify-between items-center px-4 md:px-8 py-4">
          <span className="font-mono text-xs text-foreground tracking-wider">
            MD NAFIS HUSSAIN
          </span>
          <div className="flex gap-6">
            <a href="#work" className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors">
              WORK
            </a>
            <a href="#skills" className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors">
              SKILLS
            </a>
            <a href="#achievements" className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors">
              CP
            </a>
            <a href="#contact" className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors">
              CONTACT
            </a>
          </div>
        </div>
      </nav>

      <main className="pt-14">
        <HeroSection />
        <TechMarquee />
        <ProjectsSection />
        <SkillsSection />
        <AchievementsSection />
        <ContactSection />
        <Footer />
      </main>
    </div>
  );
};

export default Index;
