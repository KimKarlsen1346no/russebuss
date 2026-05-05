import { Bus, Music, Paintbrush, Users, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  { icon: Bus, text: "Busser fra ca. 12–18 meter" },
  { icon: Users, text: "Vanlige seterader, seter vendt mot hverandre og lounge bakerst" },
  { icon: Music, text: "Lyd og lys" },
  { icon: Paintbrush, text: "Mulighet for dekor/folie etter godkjenning" },
  { icon: ShieldCheck, text: "Sjåfør for hele russeperioden eller enkeltoppdrag" },
];

export default function Intro() {
  return (
    <section className="py-24 bg-background relative z-10 border-t border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              Din partner for den perfekte feiringen
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Russebusser tilbyr utleie av russebusser til russ i hele landet. Ønsker
              du bare buss, buss med sjåfør eller buss til et enkelt arrangement, kan
              vi hjelpe deg. Vi leverer skreddersydde løsninger som gjør din fest
              uforglemmelig.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="bg-card p-8 rounded-2xl border border-card-border shadow-2xl"
          >
            <ul className="space-y-6">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="text-primary w-6 h-6" />
                  </div>
                  <span className="text-foreground font-medium text-lg">
                    {feature.text}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
