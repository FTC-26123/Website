import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const AboutSection = () => (
  <section id="about" className="py-20 md:py-28 px-6 bg-background">
    <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_1.3fr] gap-10 md:gap-20">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-6">01 / Our story</p>
        <h2 className="font-display text-4xl md:text-6xl font-bold leading-[1.05]">Two FLL teams.<br />One next step.</h2>
      </div>
      <div className="md:pt-10">
        <p className="text-xl md:text-2xl leading-relaxed mb-6">Beyond Pi started when two FIRST LEGO League teams came together to take on FIRST Tech Challenge.</p>
        <p className="text-muted-foreground text-lg leading-relaxed mb-8">Now we design, code, and build a competition robot together. Outside the field, we share what we learn through mentoring and robotics outreach.</p>
        <Link to="/outreach" className="inline-flex items-center gap-3 font-semibold border-b border-foreground pb-2">Explore our outreach <ArrowUpRight className="w-4 h-4" /></Link>
      </div>
    </div>
  </section>
);
export default AboutSection;
