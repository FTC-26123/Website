import { Mail, MapPin } from "lucide-react";
import ftcScoutIcon from "@/assets/ftcscout-icon.png";
import firstIcon from "@/assets/first-icon.png";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const ContactSection = () => {
  return (
    <section id="contact" className="site-section bg-background border-t border-border">
      <div className="site-container">
        {/* Section Header */}
        <div className="section-heading">
          <span className="section-label">
            03 / Contact
          </span>
          <h2 className="section-title">
            Let’s talk.
          </h2>
          <p className="text-muted-foreground max-w-2xl text-lg">
            Questions about our robot, mentoring, or sponsorship? Email the team.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="contact-details">
            <h3 className="font-display text-xl font-bold text-foreground mb-6">
              Contact Info
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-secondary flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <a
                    href="mailto:info@beyondpi.org"
                    className="text-foreground font-medium hover:text-primary transition-colors"
                  >
                    info@beyondpi.org
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-secondary flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="text-foreground font-medium">Austin, Texas</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-sm text-muted-foreground mb-3">Follow Us</p>
              <div className="flex flex-wrap gap-3">
                <a 
                  href="https://ftcscout.org/teams/26123" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 px-3 border border-border bg-transparent flex items-center gap-2 hover:bg-primary/10 transition-colors"
                >
                  <img src={ftcScoutIcon} alt="FTC Scout" className="w-6 h-6" />
                  <span className="text-sm font-medium text-foreground">FTC Scout</span>
                </a>
                <a 
                  href="https://ftc-events.firstinspires.org/team/26123" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 px-3 border border-border bg-transparent flex items-center gap-2 hover:bg-primary/10 transition-colors"
                >
                  <img src={firstIcon} alt="FIRST Inspires" className="w-6 h-6" />
                  <span className="text-sm font-medium text-foreground">FIRST Inspires</span>
                </a>
              </div>
            </div>
          </div>

          <div className="bg-secondary border-t-2 border-primary p-6 md:p-8 text-foreground flex flex-col justify-center">
            <h4 className="font-display text-2xl font-bold mb-3">
              Become a Sponsor
            </h4>
            <p className="text-muted-foreground mb-6">
              Support our robot, competition season, and outreach. See how you can help Beyond Pi.
            </p>
            <Button className="w-full font-semibold" asChild>
              <Link to="/sponsorship">Sponsorship Info</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
