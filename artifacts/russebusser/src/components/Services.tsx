import { motion } from "framer-motion";
import { PartyPopper, Users, Wrench, Navigation, PaintBucket, Speaker } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    icon: PartyPopper,
    title: "Russebuss til russetiden",
    description: "Den komplette russeopplevelsen med alt inkludert.",
  },
  {
    icon: Users,
    title: "Buss til fest og arrangement",
    description: "Perfekt for utdrikningslag, firmafest og skoleball.",
  },
  {
    icon: Wrench,
    title: "Bygging/tilpasning av buss",
    description: "Vi bygger og tilpasser bussen etter deres ønsker.",
  },
  {
    icon: Navigation,
    title: "Transport med sjåfør",
    description: "Erfarne sjåfører for hele perioden eller enkeltoppdrag.",
  },
  {
    icon: PaintBucket,
    title: "Dekor, folie og tagging",
    description: "Profesjonell dekor i samarbeid med de beste foliemakerne.",
  },
  {
    icon: Speaker,
    title: "Lyd, lys og teknisk utstyr",
    description: "Lydanlegg fra 100–1000 db, diskolys, røykmaskin og mer.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function Services() {
  return (
    <section id="tjenester" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Tjenester</h2>
          <p className="text-lg text-muted-foreground">
            Vi leverer alt du trenger for en vellykket rulling, uansett om det er for
            russetiden eller en kveld med venner.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <Card className="h-full bg-card/50 backdrop-blur-sm border-card-border hover:border-primary/50 transition-all duration-300">
                <CardHeader>
                  <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mb-4">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  <CardTitle className="text-xl text-white">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
