const references = [
  "Bangbuss 2006 Valler",
  "Sesamstasjon 2007",
  "DVNO 2008",
  "Save the wave 2009",
  "Pokerfjes 2009",
  "Psykadelic 2010",
  "Hair 2011 Asker",
  "Turbo 2012 Asker",
  "La santé 2013 Nydalen Oslo",
  "TADS Crazy Kengeru 2014",
  "Camelot 2014 Lillestrøm",
  "HolySmoke 2015 Sandvika",
  "Magenta 2015 Horten",
  "Coney Island 2016 Bærum",
  "Zouk 2017 Bærum",
  "Catch my drift 2018 Bærum",
  "New Decade 2019 Bærum",
  "Området 2021",
  "Toppetasjen 2022",
  "RullFire 2023",
  "Buss ledig foreløpig 2027",
];

export default function References() {
  return (
    <section id="referanser" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-white mb-16">
          Russebusser som har leid av oss
        </h2>

        <div className="flex flex-wrap justify-center gap-4">
          {references.map((ref, idx) => (
            <div
              key={idx}
              className="bg-card border border-border px-6 py-3 rounded-full text-foreground font-medium text-sm md:text-base shadow-sm hover:border-primary/50 transition-colors"
            >
              {ref}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
