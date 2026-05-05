import { Armchair, Volume2, Tv, Smartphone, Lightbulb, Footprints, UserCheck, Cloud } from "lucide-react";

const gridItems = [
  { icon: Armchair, text: "Masse sitteplasser med lounge" },
  { icon: Volume2, text: "Lydanlegg (L-Acoustics)" },
  { icon: Tv, text: "TV-skjermer" },
  { icon: Smartphone, text: "Aux / mobiltilkobling" },
  { icon: Lightbulb, text: "Lys (LED innvendig/utvendig)" },
  { icon: Footprints, text: "Dansegulv" },
  { icon: UserCheck, text: "Sikker sjåfør" },
  { icon: Cloud, text: "Røykmaskin/diskolys etter avtale" },
];

export default function Features() {
  return (
    <section className="py-24 bg-card relative">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-16">
          Russebusser gir deg:
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {gridItems.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center text-center gap-4 group">
              <div className="w-20 h-20 rounded-full bg-background border border-border flex items-center justify-center group-hover:scale-110 group-hover:border-primary transition-all duration-300">
                <item.icon className="w-8 h-8 text-primary" />
              </div>
              <p className="font-medium text-foreground text-sm md:text-base max-w-[150px]">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
