import { CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const pricingPoints = [
  "Sjåfør, kost og losji ved lengre turer (Landstreff: Stavanger, Lillehammer, Telemark/Fredriksten)",
  "Lagring av buss",
  "EU-kontroll og forsikring",
  "Kjøretider og hviletidsbestemmelser",
  "Kilometer og antall dager",
  "Leieperiode avtales i forhold til ønsket lengde",
  "Ekstra timer kan komme i tillegg etter avtale",
  "Generatorer og strøm 12kw kontinuerlig",
];

export default function Pricing() {
  return (
    <section className="py-24 bg-card border-y border-border">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Slik beregnes prisen
          </h2>
          <p className="text-lg text-muted-foreground">
            Pris beregnes ut fra behov, kjørelengde, ønsket periode, sjåfør, utstyr
            og eventuell tilpasning.
          </p>
        </div>

        <Card className="bg-background border-primary/20 shadow-2xl">
          <CardContent className="p-8 md:p-12">
            <ul className="grid md:grid-cols-2 gap-6">
              {pricingPoints.map((point, idx) => (
                <li key={idx} className="flex gap-4 items-start">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
