import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import BrandLogo from "@/components/BrandLogo";

const navLinks = [
  { href: "#about", label: "About", isSection: true },
  { href: "#robot", label: "Robot", isSection: true },
  { href: "/past-seasons", label: "Past Seasons", isSection: false },
  { href: "/outreach", label: "Outreach", isSection: false },
  { href: "/sponsorship", label: "Sponsorship", isSection: false },
  { href: "/meet-the-team", label: "Team", isSection: false },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    if (isHomePage) {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = "/" + href;
    }
    setIsMobileMenuOpen(false);
  };

  const showSolidNav = true;

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        showSolidNav
          ? "bg-card border-b border-border shadow-sm site-nav" 
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link 
            to="/"
            onClick={() => {
              if (isHomePage) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="flex items-center gap-3"
          >
            <BrandLogo className="w-12 h-12 rounded-lg" />
            <span className={`font-display text-xl font-bold ${showSolidNav ? 'text-foreground' : 'text-primary-foreground'}`}>
              Beyond Pi
            </span>
            <span className={`text-xs font-mono ${showSolidNav ? 'text-muted-foreground' : 'text-primary-foreground/70'}`}>
              #26123
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              link.isSection ? (
                <button
                  type="button"
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className={`text-sm font-medium transition-all duration-150 hover:scale-105 active:scale-95 ${
                    showSolidNav
                      ? 'text-muted-foreground hover:text-primary' 
                      : 'text-primary-foreground/80 hover:text-primary-foreground'
                  }`}
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`text-sm font-medium transition-all duration-150 hover:scale-105 active:scale-95 ${
                    showSolidNav
                      ? 'text-muted-foreground hover:text-primary' 
                      : 'text-primary-foreground/80 hover:text-primary-foreground'
                  }`}
                >
                  {link.label}
                </Link>
              )
            ))}
            <Button 
              size="sm" 
              variant="ghost"
              className={`font-medium ${
                showSolidNav
                  ? 'text-muted-foreground hover:text-primary' 
                  : 'text-primary-foreground/80 hover:text-primary-foreground'
              }`}
              onClick={() => scrollToSection("#contact")}
            >
              Contact
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            type="button"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            className={`lg:hidden ${showSolidNav ? 'text-foreground' : 'text-primary-foreground'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 bg-card rounded-b-2xl shadow-lg menu-enter">
            <div className="flex flex-col gap-2 px-4">
              {navLinks.map((link) => (
                link.isSection ? (
                  <button
                    type="button"
                    key={link.href}
                    onClick={() => scrollToSection(link.href)}
                    className="text-left text-foreground hover:text-primary transition-colors py-2"
                  >
                    {link.label}
                  </button>
                ) : (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-left text-foreground hover:text-primary transition-colors py-2"
                  >
                    {link.label}
                  </Link>
                )
              ))}
              <Button 
                variant="outline"
                className="font-medium mt-2"
                onClick={() => { scrollToSection("#contact"); }}
              >
                Contact
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
