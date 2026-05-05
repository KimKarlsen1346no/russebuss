import { Mail, Phone, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Contact() {
  return (
    <section id="kontakt" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-12">
            Kontakt oss
          </h2>
          
          <div className="grid sm:grid-cols-3 gap-8 mb-12">
            <a href="tel:+4791170906" className="flex flex-col items-center gap-4 group">
              <div className="w-16 h-16 rounded-full bg-card border border-border flex items-center justify-center group-hover:border-primary transition-colors">
                <Phone className="w-8 h-8 text-primary" />
              </div>
              <span className="text-lg font-medium text-foreground group-hover:text-primary transition-colors">+47 91 17 09 06</span>
            </a>

            <a href="mailto:info@russebusser.no" className="flex flex-col items-center gap-4 group">
              <div className="w-16 h-16 rounded-full bg-card border border-border flex items-center justify-center group-hover:border-primary transition-colors">
                <Mail className="w-8 h-8 text-primary" />
              </div>
              <span className="text-lg font-medium text-foreground group-hover:text-primary transition-colors">info@russebusser.no</span>
            </a>

            <a href="https://www.facebook.com/russebusser.no" target="_blank" rel="noreferrer" className="flex flex-col items-center gap-4 group">
              <div className="w-16 h-16 rounded-full bg-card border border-border flex items-center justify-center group-hover:border-primary transition-colors">
                <ExternalLink className="w-8 h-8 text-primary" />
              </div>
              <span className="text-lg font-medium text-foreground group-hover:text-primary transition-colors">Facebook</span>
            </a>
          </div>

          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full font-bold h-14 px-8 text-lg">
            <a href="#foresporsel">Send oss en forespørsel</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
