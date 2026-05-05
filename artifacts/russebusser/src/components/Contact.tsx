import { Mail, Phone } from "lucide-react";
import { SiFacebook, SiInstagram } from "react-icons/si";
import { Button } from "@/components/ui/button";

export default function Contact() {
  return (
    <section id="kontakt" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-12">
            Kontakt oss
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <a
              href="tel:+4791170906"
              data-testid="link-contact-phone"
              className="flex flex-col items-center gap-4 group"
            >
              <div className="w-16 h-16 rounded-full bg-card border border-border flex items-center justify-center group-hover:border-primary transition-colors">
                <Phone className="w-8 h-8 text-primary" />
              </div>
              <span className="text-lg font-medium text-foreground group-hover:text-primary transition-colors">
                +47 91 17 09 06
              </span>
            </a>

            <a
              href="mailto:info@russebusser.no"
              data-testid="link-contact-email"
              className="flex flex-col items-center gap-4 group"
            >
              <div className="w-16 h-16 rounded-full bg-card border border-border flex items-center justify-center group-hover:border-primary transition-colors">
                <Mail className="w-8 h-8 text-primary" />
              </div>
              <span className="text-lg font-medium text-foreground group-hover:text-primary transition-colors">
                info@russebusser.no
              </span>
            </a>

            <a
              href="https://www.facebook.com/russebusser.no"
              target="_blank"
              rel="noreferrer"
              aria-label="Besøk oss på Facebook"
              data-testid="link-contact-facebook"
              className="flex flex-col items-center gap-4 group"
            >
              <div className="w-16 h-16 rounded-full bg-card border border-border flex items-center justify-center group-hover:border-primary transition-colors">
                <SiFacebook className="w-8 h-8 text-primary" size={32} />
              </div>
              <span className="text-lg font-medium text-foreground group-hover:text-primary transition-colors">
                Facebook
              </span>
            </a>

            <a
              href="https://www.instagram.com/russebusser.no"
              target="_blank"
              rel="noreferrer"
              aria-label="Besøk oss på Instagram"
              data-testid="link-contact-instagram"
              className="flex flex-col items-center gap-4 group"
            >
              <div className="w-16 h-16 rounded-full bg-card border border-border flex items-center justify-center group-hover:border-primary transition-colors">
                <SiInstagram className="w-8 h-8 text-primary" size={32} />
              </div>
              <span className="text-lg font-medium text-foreground group-hover:text-primary transition-colors">
                Instagram
              </span>
            </a>
          </div>

          <p className="text-muted-foreground mb-8">
            Følg oss på Facebook og Instagram
          </p>

          <Button
            asChild
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full font-bold h-14 px-8 text-lg"
          >
            <a href="#foresporsel" data-testid="btn-contact-request">
              Send oss en forespørsel
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
