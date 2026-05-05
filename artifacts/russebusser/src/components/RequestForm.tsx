import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "wouter";

const formSchema = z.object({
  typeHenvendelse: z.enum(["Forespørsel", "Booking"], {
    required_error: "Vennligst velg type henvendelse",
  }),
  navn: z.string().min(2, { message: "Navn må være minst 2 tegn" }),
  epost: z.string().email({ message: "Ugyldig e-postadresse" }),
  telefon: z.string().min(8, { message: "Ugyldig telefonnummer" }),
  hentedato: z.string().min(1, { message: "Hentedato er påkrevd" }),
  hentetid: z.string().min(1, { message: "Klokkeslett for henting er påkrevd" }),
  henteadresse: z.string().min(1, { message: "Henteadresse er påkrevd" }),
  postnummer: z.string().min(4, { message: "Postnummer er påkrevd" }),
  sted: z.string().min(1, { message: "Sted er påkrevd" }),
  returdato: z.string().optional(),
  returtid: z.string().optional(),
  returadresse: z.string().optional(),
  returPostnummer: z.string().optional(),
  returSted: z.string().optional(),
  antallPersoner: z.coerce.number().optional(),
  formaal: z.string().optional(),
  sjafor: z.enum(["Ja", "Nei", "Usikker"], {
    required_error: "Vennligst oppgi om dere ønsker sjåfør",
  }),
  kommentar: z.string().optional(),
  antispam: z.string().refine((val) => val === "10", {
    message: "Feil svar på sikkerhetsspørsmål",
  }),
});

export default function RequestForm() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      navn: "",
      epost: "",
      telefon: "",
      hentedato: "",
      hentetid: "",
      henteadresse: "",
      postnummer: "",
      sted: "",
      returdato: "",
      returtid: "",
      returadresse: "",
      returPostnummer: "",
      returSted: "",
      antallPersoner: undefined,
      formaal: undefined,
      kommentar: "",
      antispam: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    setSubmitError(null);

    const formData = new FormData();
    formData.append("formType", "dagsleie");
    Object.entries(values).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, String(value));
      }
    });

    try {
      const response = await fetch("/send.php", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();
      if (result.success) {
        setIsSuccess(true);
        form.reset();
      } else {
        setSubmitError(result.message ?? "Noe gikk galt. Prøv igjen eller kontakt oss direkte.");
      }
    } catch {
      setSubmitError("Noe gikk galt. Prøv igjen eller kontakt oss direkte på post@russebusser.no");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="foresporsel" className="py-24 bg-card border-y border-border">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Send forespørsel
          </h2>
          <p className="text-lg text-muted-foreground mb-6">
            Fyll ut skjemaet under, så tar vi kontakt med deg så raskt som mulig.
            Påkrevde felt er merket med *.
          </p>

          {/* Clarifying text + link to russetid */}
          <div className="inline-block rounded-2xl border border-primary/30 bg-primary/5 px-6 py-5 text-left max-w-2xl">
            <p className="text-sm text-muted-foreground mb-3">
              Dette skjemaet gjelder dagsleie, enkeltturer og arrangementer.
              Skal dere leie russebuss for hele russetiden, bruk skjemaet for russetid.
            </p>
            <Link
              href="/russetid"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
            >
              Skjema for russetiden
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {isSuccess ? (
          <Card className="bg-green-950/20 border-green-500/30">
            <CardContent className="p-12 flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-500" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Takk! Forespørselen er sendt.
              </h3>
              <p className="text-muted-foreground text-lg">
                Vi tar kontakt så raskt som mulig.
              </p>
              <Button
                variant="outline"
                className="mt-8"
                onClick={() => {
                  form.reset();
                  setIsSuccess(false);
                }}
              >
                Send ny forespørsel
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="bg-background p-8 rounded-2xl border border-border shadow-xl space-y-6">
                <FormField
                  control={form.control}
                  name="typeHenvendelse"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel className="text-base text-foreground font-semibold">
                        Type henvendelse *
                      </FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex flex-col sm:flex-row gap-4"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0 bg-card p-4 rounded-xl border border-border">
                            <FormControl>
                              <RadioGroupItem value="Forespørsel" />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer text-foreground">
                              Forespørsel
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0 bg-card p-4 rounded-xl border border-border">
                            <FormControl>
                              <RadioGroupItem value="Booking" />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer text-foreground">
                              Booking
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 gap-6">
                  <FormField
                    control={form.control}
                    name="navn"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Navn *</FormLabel>
                        <FormControl>
                          <Input placeholder="Fornavn og etternavn" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="epost"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>E-post *</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="din@epost.no" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="telefon"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Telefonnummer *</FormLabel>
                        <FormControl>
                          <Input type="tel" placeholder="+47" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="hentedato"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Hentedato *</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="hentetid"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Klokkeslett for henting *</FormLabel>
                        <FormControl>
                          <Input type="time" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 gap-6">
                  <FormField
                    control={form.control}
                    name="henteadresse"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Henteadresse *</FormLabel>
                        <FormControl>
                          <Input placeholder="Gatenavn og nummer" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="postnummer"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Postnummer *</FormLabel>
                        <FormControl>
                          <Input placeholder="XXXX" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="sted"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>By/sted *</FormLabel>
                        <FormControl>
                          <Input placeholder="Sted" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6 pt-6 border-t border-border">
                  <FormField
                    control={form.control}
                    name="returdato"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Returdato (valgfritt)</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="returtid"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Returtid (valgfritt)</FormLabel>
                        <FormControl>
                          <Input type="time" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 gap-6">
                  <FormField
                    control={form.control}
                    name="returadresse"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Leveringsadresse (valgfritt)</FormLabel>
                        <FormControl>
                          <Input placeholder="Gatenavn og nummer" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="returPostnummer"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Postnummer retur (valgfritt)</FormLabel>
                        <FormControl>
                          <Input placeholder="XXXX" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="returSted"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>By/sted retur (valgfritt)</FormLabel>
                        <FormControl>
                          <Input placeholder="Sted" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6 pt-6 border-t border-border">
                  <FormField
                    control={form.control}
                    name="antallPersoner"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Antall personer</FormLabel>
                        <FormControl>
                          <Input type="number" min="1" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="formaal"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Hva gjelder forespørselen?</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Velg arrangement" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Fest">Fest</SelectItem>
                            <SelectItem value="Firmafest">Firmafest</SelectItem>
                            <SelectItem value="Utdrikningslag">Utdrikningslag</SelectItem>
                            <SelectItem value="Skoleball">Skoleball</SelectItem>
                            <SelectItem value="Festival/konsert">Festival/konsert</SelectItem>
                            <SelectItem value="Annet">Annet</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="sjafor"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel className="text-base text-foreground font-semibold">
                        Ønsker dere sjåfør? *
                      </FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex flex-col sm:flex-row gap-4"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0 bg-card p-4 rounded-xl border border-border">
                            <FormControl>
                              <RadioGroupItem value="Ja" />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer text-foreground">
                              Ja
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0 bg-card p-4 rounded-xl border border-border">
                            <FormControl>
                              <RadioGroupItem value="Nei" />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer text-foreground">
                              Nei
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0 bg-card p-4 rounded-xl border border-border">
                            <FormControl>
                              <RadioGroupItem value="Usikker" />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer text-foreground">
                              Usikker
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="kommentar"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Kommentarer / ekstra informasjon</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Her kan dere skrive ekstra informasjon dere ønsker å gi oss, for eksempel flere stoppesteder, spesielle ønsker, krav til utstyr eller annen praktisk informasjon."
                          className="min-h-[120px]"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription className="text-muted-foreground/70 text-xs">
                        Her kan dere skrive ekstra informasjon dere ønsker å gi oss, for eksempel
                        flere stoppesteder, spesielle ønsker, krav til utstyr eller annen praktisk
                        informasjon.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="antispam"
                  render={({ field }) => (
                    <FormItem className="max-w-[200px]">
                      <FormLabel>Hva er 3 + 7? *</FormLabel>
                      <FormControl>
                        <Input placeholder="Svar" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {submitError && (
                  <div className="rounded-xl border border-red-500/30 bg-red-950/20 px-4 py-3 text-red-400 text-sm">
                    {submitError}
                  </div>
                )}

                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90 h-14 text-lg font-bold rounded-xl mt-4 disabled:opacity-60"
                  data-testid="btn-submit-request"
                >
                  {isSubmitting ? "Sender..." : "Send forespørsel"}
                </Button>
              </div>
            </form>
          </Form>
        )}
      </div>
    </section>
  );
}
