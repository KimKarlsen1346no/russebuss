import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { SiFacebook, SiInstagram } from "react-icons/si";
import { Link, useLocation } from "wouter";

const socialLinks = [
  {
    href: "https://www.facebook.com/russebusser.no",
    label: "Besøk oss på Facebook",
    Icon: SiFacebook,
    testId: "link-header-facebook",
  },
  {
    href: "https://www.instagram.com/russebusser.no",
    label: "Besøk oss på Instagram",
    Icon: SiInstagram,
    testId: "link-header-instagram",
  },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const isRussetid = location === "/russetid";

  const navLinks = [
    { name: "Hjem",        href: isRussetid ? "/" : "#",                isRoute: isRussetid },
    { name: "Tjenester",   href: isRussetid ? "/#tjenester" : "#tjenester",  isRoute: false },
    { name: "Busser",      href: isRussetid ? "/#busser" : "#busser",        isRoute: false },
    { name: "Referanser",  href: isRussetid ? "/#referanser" : "#referanser", isRoute: false },
    { name: "Forespørsel", href: isRussetid ? "/#foresporsel" : "#foresporsel", isRoute: false },
    { name: "Russetid",    href: "/russetid",                                isRoute: true },
    { name: "Kontakt",     href: isRussetid ? "/#kontakt" : "#kontakt",      isRoute: false },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-b border-white/10 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link
          href="/"
          className="flex flex-col"
        >
          <span className="text-2xl font-bold tracking-tight text-white leading-none">
            Russebusser.no
          </span>
          <span className="text-xs text-primary font-medium tracking-widest uppercase mt-1">
            Utleie av russebusser
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) =>
            link.isRoute ? (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  location === link.href
                    ? "text-primary"
                    : "text-foreground/80 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            ) : (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-foreground/80 hover:text-white transition-colors"
              >
                {link.name}
              </a>
            )
          )}

          {/* Desktop social icons */}
          <div className="flex items-center gap-3 border-l border-white/15 pl-6">
            {socialLinks.map(({ href, label, Icon, testId }) => (
              <a
                key={testId}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                data-testid={testId}
                className="text-foreground/60 hover:text-accent transition-colors"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          data-testid="btn-mobile-menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-border shadow-2xl p-4 flex flex-col gap-4">
          {navLinks.map((link) =>
            link.isRoute ? (
              <Link
                key={link.name}
                href={link.href}
                className={`text-lg font-medium p-2 transition-colors ${
                  location === link.href
                    ? "text-primary"
                    : "text-foreground hover:text-primary"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ) : (
              <a
                key={link.name}
                href={link.href}
                className="text-lg font-medium p-2 text-foreground hover:text-primary transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            )
          )}

          {/* Mobile social icons */}
          <div className="flex items-center gap-5 pt-2 border-t border-border px-2">
            {socialLinks.map(({ href, label, Icon, testId }) => (
              <a
                key={testId}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                data-testid={`mobile-${testId}`}
                className="flex items-center gap-2 text-foreground/60 hover:text-accent transition-colors text-sm"
              >
                <Icon size={18} />
                <span>{label.replace("Besøk oss på ", "")}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
