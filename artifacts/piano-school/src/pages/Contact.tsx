import { Layout } from "@/components/Layout";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useSubmitContact } from "@workspace/api-client-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { MapPin, Mail } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Le nom est requis"),
  email: z.string().email("Courriel invalide"),
  subject: z.string().min(2, "Le sujet est requis"),
  message: z.string().min(10, "Le message doit contenir au moins 10 caractères"),
});

type ContactValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const [isSuccess, setIsSuccess] = useState(false);
  const submitContact = useSubmitContact();

  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = (data: ContactValues) => {
    submitContact.mutate({ data }, {
      onSuccess: () => {
        setIsSuccess(true);
      }
    });
  };

  return (
    <Layout>
      <div className="bg-ink py-16 md:py-24 min-h-[80vh] flex flex-col justify-center">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">
            
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <div className="eyebrow mb-4">Nous joindre</div>
              <h1 className="text-4xl md:text-5xl font-serif text-ivory mb-8">
                Parlons <span className="text-brass italic">musique.</span>
              </h1>
              
              <div className="space-y-8 mt-12">
                <div className="flex items-start gap-4">
                  <div className="bg-ink-2 p-3 rounded-full text-brass border border-line">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-mono uppercase text-xs tracking-widest text-brass-dark mb-1">Courriel</h3>
                    <a href="mailto:info@mypianopdf.com" className="text-ivory text-lg hover:text-brass transition-colors">
                      info@mypianopdf.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-ink-2 p-3 rounded-full text-brass border border-line">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-mono uppercase text-xs tracking-widest text-brass-dark mb-1">Studio</h3>
                    <p className="text-ivory text-lg">Acton Vale, Québec</p>
                    <p className="text-ivory/50 text-sm mt-1">L'adresse exacte vous sera communiquée lors de votre inscription.</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Form */}
            <div className="lg:col-span-3">
              {isSuccess ? (
                <div className="dark-card p-10 h-full flex flex-col items-center justify-center text-center border-brass/30">
                  <div className="w-16 h-16 bg-brass/20 text-brass rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">✓</div>
                  <h2 className="text-2xl font-serif text-brass mb-4">Message envoyé !</h2>
                  <p className="text-ivory/80 text-lg">Merci de nous avoir contactés. Nous vous répondrons dans les plus brefs délais.</p>
                </div>
              ) : (
                <div className="dark-card p-8 md:p-10 shadow-xl">
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="name"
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
                      </div>

                      <FormField
                        control={form.control}
                        name="subject"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-ivory/90">Sujet *</FormLabel>
                            <FormControl>
                              <Input placeholder="Ex: Renseignement sur les cours" className="bg-ink-2 border-line text-ivory placeholder:text-ivory/30 focus-visible:ring-brass" {...field} />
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
                            <FormLabel className="text-ivory/90">Message *</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Comment pouvons-nous vous aider ?" 
                                className="bg-ink-2 border-line text-ivory placeholder:text-ivory/30 focus-visible:ring-brass min-h-[150px]" 
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage className="text-red-400" />
                          </FormItem>
                        )}
                      />

                      <button 
                        type="submit" 
                        disabled={submitContact.isPending}
                        className="btn-primary w-full py-4 text-lg mt-2 disabled:opacity-50"
                      >
                        {submitContact.isPending ? "Envoi en cours..." : "Envoyer le message"}
                      </button>
                    </form>
                  </Form>
                </div>
              )}
            </div>
            
          </div>
        </div>
      </div>
    </Layout>
  );
}