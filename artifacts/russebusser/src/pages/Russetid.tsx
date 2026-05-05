import { Link } from "wouter";
import { ArrowLeft, Bus, Users, Music, MapPin } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RussetidForm from "@/components/RussetidForm";

const highlights = [
  {
    icon: Bus,
    title: "Leie eller kjøp",
    text: "Vi tilbyr både leie og kjøp av skreddersydde russebusser for hele russetiden.",
  },
  {
    icon: Users,
    title: "Sjåfør inkludert",
    text: "Erfarne sjåfører tilgjengelig for hele perioden, så dere kan nyte feiringen fullt ut.",
  },
  {
    icon: Music,
    title: "Lyd og lys",
    text: "Profesjonelt lydanlegg, diskolys, røykmaskin og mer – tilpasset etter deres ønsker.",
  },
  {
    icon: MapPin,
    title: "Landstreff",
    text: "Vi hjelper dere til og fra landstreff med full pakke.",
  },
];

export default function Russetid() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 pt-28 pb-24">
        {/* Back link */}
        <div className="container mx-auto px-4 md:px-6 max-w-4xl mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors"
          >
            <ArrowLeft size={14} />
            Tilbake til forsiden
          </Link>
        </div>

        {/* Hero */}
        <div className="container mx-auto px-4 md:px-6 max-w-4xl mb-16">
          <div className="text-center">
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-primary mb-4">
              Russebuss for russetiden
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Leie eller kjøpe russebuss for russetiden
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Skal dere ha russebuss for hele russetiden? Fyll ut skjemaet under,
              så tar vi kontakt og ser på muligheter for leie, kjøp, sjåfør, lyd,
              lys og tilpasninger.
            </p>
          </div>
        </div>

        {/* Highlights */}
        <div className="container mx-auto px-4 md:px-6 max-w-4xl mb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="bg-card border border-border rounded-2xl p-6 flex flex-col gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Icon size={20} className="text-primary" />
                </div>
                <h3 className="font-semibold text-white text-sm">{title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="container mx-auto px-4 md:px-6 max-w-4xl mb-10">
          <div className="border-t border-border" />
        </div>

        {/* Form section */}
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Send forespørsel
            </h2>
            <p className="text-muted-foreground">
              Fyll ut skjemaet under, så kontakter vi deg så raskt som mulig.
              Påkrevde felt er merket med *.
            </p>
            <p className="text-xs text-muted-foreground/60 mt-2">
              Gjelder dagsleie eller enkeltarrangement?{" "}
              <Link
                href="/#foresporsel"
                className="text-primary hover:underline"
              >
                Bruk dagsleie-skjemaet her.
              </Link>
            </p>
          </div>

          <RussetidForm />
        </div>
      </main>

      <Footer />
    </div>
  );
}
