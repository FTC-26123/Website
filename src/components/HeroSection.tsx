import { Button } from "@/components/ui/button";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import teamHeroImage from "@/assets/team-hero.png";

const HeroSection = () => {
  const scrollToRobot = () => {
    document.getElementById("robot")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="editorial-hero relative overflow-hidden bg-primary pt-36 pb-16 lg:pt-44 lg:pb-24">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${teamHeroImage})` }} />
      <div className="absolute inset-0 hero-tint" />
      <div className="relative max-w-6xl mx-auto px-6 hero-copy">
        <p className="font-mono text-xs tracking-widest uppercase mb-8">FIRST Tech Challenge / Team 26123</p>
        <h1 className="font-display text-7xl sm:text-8xl lg:text-[10rem] font-bold leading-[0.85] tracking-tight mb-10">Beyond<br />Pi<span className="text-foreground/50">.</span></h1>
        <p className="text-lg md:text-xl max-w-md leading-relaxed mb-8">Seven students. One robot. A new challenge every season. We’re Beyond Pi, an FTC robotics team.</p>
        <div className="flex flex-wrap gap-4">
          <Button size="lg" className="bg-foreground text-background hover:bg-foreground/90 rounded-none" asChild>
            <Link to="/meet-the-team">Meet the Team <ArrowUpRight className="ml-3 w-4 h-4" /></Link>
          </Button>
          <Button size="lg" variant="outline" className="rounded-none bg-transparent border-foreground/40 hover:bg-primary text-foreground" onClick={scrollToRobot}>Our Robot <ArrowDown className="ml-3 w-4 h-4" /></Button>
        </div>
        <div className="mt-16 lg:mt-24 pt-5 border-t border-foreground/30 flex flex-wrap justify-between gap-3 font-mono text-xs uppercase tracking-wider">
          <span>Design. Build. Test. Repeat.</span><span>2026–2027 Season</span>
        </div>
      </div>
    </section>
  );
};
export default HeroSection;
