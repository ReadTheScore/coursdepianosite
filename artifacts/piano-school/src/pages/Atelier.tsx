import { Layout } from "@/components/Layout";
import { PianoKeyboard } from "@/components/PianoKeyboard";
import { Link } from "wouter";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function Atelier() {
  return (
    <Layout>
      <div className="bg-burgundy py-20 border-b border-line text-ivory">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <div className="eyebrow text-brass mb-4">Événement Spécial</div>
          <h1 className="text-4xl md:text-5xl font-serif mb-6">Lire la musique,<br/><span className="italic">Facile & Amusant !</span></h1>
          <p className="text-ivory/90 text-lg max-w-2xl mx-auto">
            Un atelier intensif conçu pour démystifier le solfège et vous donner les clés d'une lecture fluide.
          </p>
        </div>
      </div>

      <div className="bg-ink py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-serif text-brass mb-6">Pour qui est cet atelier ?</h2>
              <p className="text-ivory/80 mb-4 leading-relaxed">
                Cet atelier s'adresse à toute personne souhaitant apprendre à lire la musique ou améliorer sa vitesse de lecture. Choristes, musiciens amateurs, ou curieux : aucune expérience préalable n'est requise.
              </p>
              <ul className="space-y-3 mb-8 text-ivory/80">
                <li className="flex items-start gap-2"><span className="text-brass">✦</span> Comprendre la portée et les clés</li>
                <li className="flex items-start gap-2"><span className="text-brass">✦</span> Astuces mnémotechniques infaillibles</li>
                <li className="flex items-start gap-2"><span className="text-brass">✦</span> Pratique avec des jeux interactifs</li>
              </ul>
              
              <div className="bg-ink-2 p-6 rounded-lg border border-line mb-8">
                <div className="flex justify-between items-center mb-2">
                  <div className="eyebrow">Format</div>
                  <div className="text-ivory font-sans text-sm">Studio / En Ligne</div>
                </div>
                <div className="flex justify-between items-center">
                  <div className="eyebrow text-red-400">Attention</div>
                  <div className="text-ivory font-sans text-sm">Places très limitées</div>
                </div>
              </div>

              <Link href="/inscription?cours=atelier" className="btn-primary inline-block w-full text-center py-3">
                Réserver ma place
              </Link>
            </div>
            
            <div className="bg-ink-2 p-8 rounded-xl border border-line shadow-2xl relative overflow-hidden">
              <div className="text-center mb-8">
                <h3 className="font-serif text-2xl text-ivory mb-2">Essayez !</h3>
                <p className="text-sm text-ivory/60">Cliquez ou touchez les touches</p>
              </div>
              <div className="-mx-4">
                <PianoKeyboard />
              </div>
            </div>
          </div>

          <div className="mt-20">
            <h2 className="text-3xl font-serif text-center text-ivory mb-12">Foire aux Questions</h2>
            <div className="max-w-2xl mx-auto">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1" className="border-line">
                  <AccordionTrigger className="text-ivory hover:text-brass font-sans text-lg">Dois-je savoir jouer d'un instrument ?</AccordionTrigger>
                  <AccordionContent className="text-ivory/70 text-base leading-relaxed">
                    Absolument pas ! L'atelier se concentre uniquement sur la lecture. C'est d'ailleurs une excellente préparation avant de débuter un instrument.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2" className="border-line">
                  <AccordionTrigger className="text-ivory hover:text-brass font-sans text-lg">Combien de temps dure l'atelier ?</AccordionTrigger>
                  <AccordionContent className="text-ivory/70 text-base leading-relaxed">
                    L'atelier intensif dure environ 2 heures, incluant une courte pause. Du matériel pédagogique vous sera remis pour continuer à pratiquer chez vous.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3" className="border-line">
                  <AccordionTrigger className="text-ivory hover:text-brass font-sans text-lg">Le matériel est-il fourni ?</AccordionTrigger>
                  <AccordionContent className="text-ivory/70 text-base leading-relaxed">
                    Oui, pour les participants en studio, tout est fourni. Pour la version en ligne, un cahier d'exercices PDF vous sera envoyé à imprimer avant la séance.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}