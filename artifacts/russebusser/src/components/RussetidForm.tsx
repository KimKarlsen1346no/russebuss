import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

const formSchema = z.object({
  navn: z.string().min(2, { message: "Navn må være minst 2 tegn" }),
  epost: z.string().email({ message: "Ugyldig e-postadresse" }),
  telefon: z.string().min(8, { message: "Ugyldig telefonnummer" }),
  antallPersoner: z.string().min(1, { message: "Antall er påkrevd" }),
  leieEllerKjope: z.enum(["Leie", "Kjøpe", "Usikker"], {
    required_error: "Vennligst velg et alternativ",
  }),
  fraDato: z.string().optional(),
  tilDato: z.string().optional(),
  sjafor: z.enum(["Vi har egen sjåfør", "Vi ønsker sjåfør", "Usikker"], {
    required_error: "Vennligst velg et alternativ",
  }),
  lydLys: z.string().optional(),
  landstreff: z.enum(["Ja", "Nei", "Usikker"], {
    required_error: "Vennligst velg et alternativ",
  }),
  hvilketLandstreff: z.string().optional(),
  kommentar: z.string().optional(),
  antispam: z.string().refine((val): boolean => val === "10", {
    message: "Feil svar på sikkerhetsspørsmål",
  }),
});

export default function RussetidForm() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      navn: "",
      epost: "",
      telefon: "",
      antallPersoner: "",
      fraDato: "",
      tilDato: "",
      lydLys: "",
      hvilketLandstreff: "",
      kommentar: "",
      antispam: "",
    },
  });

  const leieEllerKjope = form.watch("leieEllerKjope");
  const landstreff = form.watch("landstreff");

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    setSubmitError(null);

    const formData = new FormData();
    formData.append("formType", "russetid");
    Object.entries(values).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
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

  if (isSuccess) {
    return (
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
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="bg-background p-8 rounded-2xl border border-border shadow-xl space-y-6">

          {/* Kontaktinformasjon */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 pb-2 border-b border-border">
              Kontaktinformasjon
            </h3>
            <div className="space-y-6">
              <FormField
                control={form.control}
                name="navn"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Navn på kontaktperson *</FormLabel>
                    <FormControl>
                      <Input placeholder="Fornavn og etternavn" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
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
              <FormField
                control={form.control}
                name="antallPersoner"
                render={({ field }) => (
                  <FormItem className="max-w-[200px]">
                    <FormLabel>Hvor mange er dere? *</FormLabel>
                    <FormControl>
                      <Input type="number" min="1" placeholder="Antall" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>

          {/* Buss */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 pb-2 border-b border-border">
              Buss
            </h3>
            <div className="space-y-6">
              <FormField
                control={form.control}
                name="leieEllerKjope"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel className="text-base font-semibold">
                      Leie eller kjøpe buss? *
                    </FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        value={field.value}
                        className="flex flex-col sm:flex-row gap-4"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0 bg-card p-4 rounded-xl border border-border">
                          <FormControl>
                            <RadioGroupItem value="Leie" />
                          </FormControl>
                          <FormLabel className="font-normal cursor-pointer text-foreground">Leie</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0 bg-card p-4 rounded-xl border border-border">
                          <FormControl>
                            <RadioGroupItem value="Kjøpe" />
                          </FormControl>
                          <FormLabel className="font-normal cursor-pointer text-foreground">Kjøpe</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0 bg-card p-4 rounded-xl border border-border">
                          <FormControl>
                            <RadioGroupItem value="Usikker" />
                          </FormControl>
                          <FormLabel className="font-normal cursor-pointer text-foreground">Usikker</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {leieEllerKjope === "Leie" && (
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="fraDato"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Fra dato (hvis leie)</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="tilDato"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Til dato (hvis leie)</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Sjåfør og utstyr */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 pb-2 border-b border-border">
              Sjåfør og utstyr
            </h3>
            <div className="space-y-6">
              <FormField
                control={form.control}
                name="sjafor"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel className="text-base font-semibold">
                      Har dere egen sjåfør, eller ønsker dere at vi skal skaffe en? *
                    </FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        value={field.value}
                        className="flex flex-col sm:flex-row gap-4"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0 bg-card p-4 rounded-xl border border-border">
                          <FormControl>
                            <RadioGroupItem value="Vi har egen sjåfør" />
                          </FormControl>
                          <FormLabel className="font-normal cursor-pointer text-foreground">Vi har egen sjåfør</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0 bg-card p-4 rounded-xl border border-border">
                          <FormControl>
                            <RadioGroupItem value="Vi ønsker sjåfør" />
                          </FormControl>
                          <FormLabel className="font-normal cursor-pointer text-foreground">Vi ønsker sjåfør</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0 bg-card p-4 rounded-xl border border-border">
                          <FormControl>
                            <RadioGroupItem value="Usikker" />
                          </FormControl>
                          <FormLabel className="font-normal cursor-pointer text-foreground">Usikker</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="lydLys"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Hva ønsker dere inkludert av lyd/lys?</FormLabel>
                    <FormControl>
                      <Input placeholder="F.eks. diskolys, røykmaskin, høyttalere..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>

          {/* Landstreff */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 pb-2 border-b border-border">
              Landstreff
            </h3>
            <div className="space-y-6">
              <FormField
                control={form.control}
                name="landstreff"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel className="text-base font-semibold">
                      Skal dere på landstreff?
                    </FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        value={field.value}
                        className="flex flex-col sm:flex-row gap-4"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0 bg-card p-4 rounded-xl border border-border">
                          <FormControl>
                            <RadioGroupItem value="Ja" />
                          </FormControl>
                          <FormLabel className="font-normal cursor-pointer text-foreground">Ja</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0 bg-card p-4 rounded-xl border border-border">
                          <FormControl>
                            <RadioGroupItem value="Nei" />
                          </FormControl>
                          <FormLabel className="font-normal cursor-pointer text-foreground">Nei</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0 bg-card p-4 rounded-xl border border-border">
                          <FormControl>
                            <RadioGroupItem value="Usikker" />
                          </FormControl>
                          <FormLabel className="font-normal cursor-pointer text-foreground">Usikker</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {landstreff === "Ja" && (
                <FormField
                  control={form.control}
                  name="hvilketLandstreff"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Hvilket landstreff?</FormLabel>
                      <FormControl>
                        <Input placeholder="F.eks. Landstreff Stavanger 2026" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
            </div>
          </div>

          {/* Tillegg */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 pb-2 border-b border-border">
              Tilleggsinformasjon
            </h3>
            <div className="space-y-6">
              <FormField
                control={form.control}
                name="kommentar"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Noe mer dere vil at vi skal vite?</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Skriv inn eventuelle andre opplysninger her..."
                        className="min-h-[120px]"
                        {...field}
                      />
                    </FormControl>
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
            </div>
          </div>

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
            data-testid="btn-submit-russetid"
          >
            {isSubmitting ? "Sender..." : "Send forespørsel for russetiden"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
