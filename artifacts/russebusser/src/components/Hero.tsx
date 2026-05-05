import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import bgImage from "@assets/69A4CA09-E3FD-49B0-A50F-031E49D19E49_1_201_a-scaled_1777991884185.jpeg";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={bgImage}
          alt="Russebuss interiør"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6"
          >
            Lei russebuss til russ, fest og arrangement
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-foreground/80 mb-10 leading-relaxed"
          >
            Skreddersydde busser med sjåfør, lyd, lys og lounge – klare for både
            russetid og enkeltarrangementer.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button
              asChild
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg h-14 px-8 rounded-full font-bold"
              data-testid="hero-btn-book"
            >
              <a href="#foresporsel">Send forespørsel</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-lg h-14 px-8 rounded-full font-bold border-white/20 hover:bg-white/10 text-white"
              data-testid="hero-btn-services"
            >
              <a href="#tjenester">Se hva vi tilbyr</a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
