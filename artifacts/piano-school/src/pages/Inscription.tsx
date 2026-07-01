import { Layout } from "@/components/Layout";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useLocation } from "wouter";
import { useSubmitRegistration } from "@workspace/api-client-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useState, useEffect } from "react";

const registrationSchema = z.object({
  fullName: z.string().min(2, "Le nom est requis"),
  age: z.string().optional(),
  email: z.string().email("Courriel invalide"),
  phone: z.string().min(10, "Téléphone requis"),
  course: z.enum(["piano", "saxophone", "lecture-notes", "atelier"], { required_error: "Choix de cours requis" }),
  format: z.enum(["studio", "online"], { required_error: "Format préféré requis" }),
  level: z.enum(["debutant", "intermediaire", "avance"], { required_error: "Niveau requis" }),
  availability: z.string().optional(),
  message: z.string().optional(),
});

type RegistrationValues = z.infer<typeof registrationSchema>;

export default function Inscription() {
  const [location] = useLocation();
  const [isSuccess, setIsSuccess] = useState(false);
  const submitRegistration = useSubmitRegistration();

  const form = useForm<RegistrationValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      fullName: "",
      age: "",
      email: "",
      phone: "",
      availability: "",
      message: "",
    },
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const coursParam = params.get("cours");
    if (coursParam && ["piano", "saxophone", "lecture-notes", "atelier"].includes(coursParam)) {
      form.setValue("course", coursParam as any);
    }
  }, [form]);

  const onSubmit = (data: RegistrationValues) => {
    submitRegistration.mutate({ data }, {
      onSuccess: () => {
        setIsSuccess(true);
      }
    });
  };

  return (
    <Layout>
      <div className="bg-ink py-16 min-h-[80vh]">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="text-center mb-10">
            <div className="eyebrow mb-4">Rejoignez-nous</div>
            <h1 className="text-4xl font-serif text-ivory mb-4">Demande d'inscription</h1>
            <p className="text-ivory/70">Remplissez ce formulaire et nous vous contacterons rapidement pour finaliser votre inscription.</p>
          </div>

          {isSuccess ? (
            <div className="dark-card p-10 text-center border-brass/30">
              <div className="w-16 h-16 bg-brass/20 text-brass rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">✓</div>
              <h2 className="text-2xl font-serif text-brass mb-4">Merci !</h2>
              <p className="text-ivory/80 text-lg">Votre demande a bien été reçue. Nous vous contacterons sous peu pour discuter de votre parcours musical.</p>
            </div>
          ) : (
            <div className="dark-card p-8 md:p-10 shadow-xl">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-ivory/90">Nom complet *</FormLabel>
                          <FormControl>
                            <Input placeholder="Votre nom" className="bg-ink-2 border-line text-ivory placeholder:text-ivory/30 focus-visible:ring-brass" {...field} />
                          </FormControl>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="age"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-ivory/90">Âge (ou âge de l'élève)</FormLabel>
                          <FormControl>
                            <Input placeholder="Ex: 12, 35..." className="bg-ink-2 border-line text-ivory placeholder:text-ivory/30 focus-visible:ring-brass" {...field} />
                          </FormControl>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-ivory/90">Courriel *</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="votre@email.com" className="bg-ink-2 border-line text-ivory placeholder:text-ivory/30 focus-visible:ring-brass" {...field} />
                          </FormControl>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-ivory/90">Téléphone *</FormLabel>
                          <FormControl>
                            <Input type="tel" placeholder="(555) 555-5555" className="bg-ink-2 border-line text-ivory placeholder:text-ivory/30 focus-visible:ring-brass" {...field} />
                          </FormControl>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="course"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-ivory/90">Cours souhaité *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-ink-2 border-line text-ivory focus:ring-brass">
                              <SelectValue placeholder="Sélectionnez un cours" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="bg-ink-2 border-line text-ivory">
                            <SelectItem value="piano">Piano Digital</SelectItem>
                            <SelectItem value="saxophone">Saxophone</SelectItem>
                            <SelectItem value="lecture-notes">Lecture de notes rapide</SelectItem>
                            <SelectItem value="atelier">Atelier Spécial: Lire la musique</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="format"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-ivory/90">Format préféré *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-ink-2 border-line text-ivory focus:ring-brass">
                                <SelectValue placeholder="Studio ou En ligne" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="bg-ink-2 border-line text-ivory">
                              <SelectItem value="studio">En Studio à Acton Vale</SelectItem>
                              <SelectItem value="online">En Ligne</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="level"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-ivory/90">Niveau actuel *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-ink-2 border-line text-ivory focus:ring-brass">
                                <SelectValue placeholder="Votre niveau" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="bg-ink-2 border-line text-ivory">
                              <SelectItem value="debutant">Débutant</SelectItem>
                              <SelectItem value="intermediaire">Intermédiaire</SelectItem>
                              <SelectItem value="avance">Avancé</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="availability"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-ivory/90">Disponibilités (jours/heures)</FormLabel>
                        <FormControl>
                          <Input placeholder="Ex: Mardis soirs, Samedis matins..." className="bg-ink-2 border-line text-ivory placeholder:text-ivory/30 focus-visible:ring-brass" {...field} />
                        </FormControl>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-ivory/90">Questions ou commentaires</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Vos objectifs, votre expérience..." 
                            className="bg-ink-2 border-line text-ivory placeholder:text-ivory/30 focus-visible:ring-brass min-h-[100px]" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )}
                  />

                  <button 
                    type="submit" 
                    disabled={submitRegistration.isPending}
                    className="btn-primary w-full py-4 text-lg mt-4 disabled:opacity-50"
                  >
                    {submitRegistration.isPending ? "Envoi en cours..." : "Soumettre ma demande"}
                  </button>
                </form>
              </Form>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}