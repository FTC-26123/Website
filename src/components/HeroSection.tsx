import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import BrandLogo from "@/components/BrandLogo";
import teamHeroImage from "@/assets/team-hero.png";

const HeroSection = () => {
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToRobot = () => {
    document.getElementById("robot")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-32">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${teamHeroImage})` }}
      />
      
      {/* Orange Overlay */}
      <div className="absolute inset-0 hero-tint" />

      {/* Content */}
      <div className="relative z-10 px-6 max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
        <div className="text-center lg:text-left hero-copy">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/80 border border-foreground/10 mb-8">
          <span className="text-sm font-semibold text-foreground tracking-widest uppercase">FTC Robotics Team · #26123</span>
        </div>

        <h1 className="font-display text-6xl md:text-8xl font-extrabold tracking-tight mb-4 text-foreground">
          Beyond Pi
        </h1>

        <p className="font-display text-3xl md:text-4xl font-bold text-foreground/75 mb-6">
          #26123
        </p>

        <p className="text-lg md:text-xl text-foreground/80 max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
          Building robots, building futures. We're a passionate team dedicated to innovation, teamwork, and having fun!
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
          <Button 
            size="lg" 
            className="bg-foreground text-background font-semibold px-8 py-6 text-lg hover:bg-foreground/90 transition-colors"
            asChild
          >
            <Link to="/meet-the-team">Meet The Team</Link>
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-2 border-foreground/25 bg-card/85 text-foreground hover:bg-card px-8 py-6 text-lg"
            onClick={scrollToRobot}
          >
            Our Robot
          </Button>
        </div>
        </div>
        <div className="hero-logo-frame w-full max-w-md mx-auto hero-logo-enter">
          <BrandLogo className="w-full rounded-3xl shadow-xl" />
        </div>
      </div>

      {/* Scroll indicator */}
      <button 
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-foreground/80 hover:text-foreground transition-colors cursor-pointer"
      >
        <span className="text-sm font-medium">Learn More</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </button>
    </section>
  );
};

export default HeroSection;