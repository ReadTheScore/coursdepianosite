import { Layout } from "@/components/Layout";
import { PianoKeyboard } from "@/components/PianoKeyboard";
import { Link } from "wouter";
import { Music, BookOpen, Mic } from "lucide-react";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-ink py-20 px-4 overflow-hidden">
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <div className="eyebrow mb-6">École de Musique</div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-ivory mb-6 leading-tight">
            Cultivez votre passion, <br className="hidden md:block" />
            <span className="text-brass italic">note par note.</span>
          </h1>
          <p className="text-ivory/80 max-w-2xl mx-auto text-lg mb-12">
            Un espace chaleureux dédié à l'apprentissage du piano, du saxophone et de la lecture musicale, au cœur d'Acton Vale.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link href="/cours" className="btn-primary text-lg px-8 py-3">
              Découvrir nos cours
            </Link>
            <Link href="/contact" className="btn-ghost text-lg px-8 py-3">
              Nous joindre
            </Link>
          </div>

          <div className="max-w-xl mx-auto transform hover:scale-105 transition-transform duration-500">
            <PianoKeyboard />
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="bg-ivory-2 py-24 px-4 border-y border-line">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <div className="eyebrow mb-4">Notre Offre</div>
            <h2 className="text-3xl md:text-4xl font-serif text-text-dark">Les Parcours Musicaux</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="dark-card p-8 flex flex-col shadow-xl">
              <div className="text-brass mb-6"><Music className="w-10 h-10" strokeWidth={1.5} /></div>
              <h3 className="text-2xl font-serif mb-4">Piano Digital</h3>
              <p className="text-ivory/70 mb-8 flex-grow">
                Apprentissage classique et moderne adapté à votre rythme. Technique, interprétation et musicalité.
              </p>
              <Link href="/cours" className="text-brass font-mono text-sm uppercase tracking-wider hover:text-brass-dark transition-colors flex items-center gap-2">
                En savoir plus &rarr;
              </Link>
            </div>

            <div className="dark-card p-8 flex flex-col shadow-xl">
              <div className="text-brass mb-6"><Mic className="w-10 h-10" strokeWidth={1.5} /></div>
              <h3 className="text-2xl font-serif mb-4">Saxophone</h3>
              <p className="text-ivory/70 mb-8 flex-grow">
                Maîtrisez le souffle et le phrasé. Du jazz au classique, développez votre propre voix instrumentale.
              </p>
              <Link href="/cours" className="text-brass font-mono text-sm uppercase tracking-wider hover:text-brass-dark transition-colors flex items-center gap-2">
                En savoir plus &rarr;
              </Link>
            </div>

            <div className="dark-card p-8 flex flex-col shadow-xl">
              <div className="text-brass mb-6"><BookOpen className="w-10 h-10" strokeWidth={1.5} /></div>
              <h3 className="text-2xl font-serif mb-4">Lecture Rapide</h3>
              <p className="text-ivory/70 mb-8 flex-grow">
                Déchiffrez les partitions avec aisance. Une méthode progressive pour lire la musique couramment.
              </p>
              <Link href="/cours" className="text-brass font-mono text-sm uppercase tracking-wider hover:text-brass-dark transition-colors flex items-center gap-2">
                En savoir plus &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Workshop Highlight Section */}
      <section className="bg-burgundy py-20 px-4 text-ivory">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="eyebrow text-brass mb-4">Atelier Spécial</div>
          <h2 className="text-3xl md:text-5xl font-serif mb-6">Lire la musique,<br/> Facile & Amusant !</h2>
          <p className="text-lg max-w-2xl mx-auto mb-10 text-ivory/90">
            Un atelier intensif et ludique conçu pour démystifier la lecture de notes et vous donner les clés de l'autonomie musicale.
          </p>
          <Link href="/atelier" className="inline-block bg-ivory text-burgundy font-bold font-sans px-8 py-3 rounded-md hover:bg-ivory-2 transition-colors">
            Découvrir l'atelier
          </Link>
        </div>
      </section>

      {/* Formats Section */}
      <section className="bg-ink-2 py-24 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="eyebrow mb-4">Flexibilité</div>
              <h2 className="text-3xl md:text-4xl font-serif text-ivory mb-6">Deux formules,<br/><span className="text-brass italic">la même qualité.</span></h2>
              <p className="text-ivory/70 text-lg mb-6">
                Nous nous adaptons à votre style de vie. Que vous préfériez la chaleur de notre studio ou le confort de votre foyer, l'enseignement reste personnalisé et rigoureux.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <span className="text-brass mt-1">✦</span>
                  <div>
                    <strong className="block text-ivory font-serif text-lg">En Studio à Acton Vale</strong>
                    <span className="text-ivory/60 text-sm">Sur un piano à queue, dans une ambiance inspirante.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-brass mt-1">✦</span>
                  <div>
                    <strong className="block text-ivory font-serif text-lg">En Ligne</strong>
                    <span className="text-ivory/60 text-sm">Via visioconférence haute qualité, depuis chez vous.</span>
                  </div>
                </li>
              </ul>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] bg-ink rounded-lg border border-line p-8 flex items-center justify-center relative overflow-hidden shadow-2xl">
                 <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brass to-ink"></div>
                 <div className="text-center relative z-10">
                   <h3 className="font-serif text-3xl mb-4 text-ivory">Prêt à commencer?</h3>
                   <Link href="/inscription" className="btn-primary inline-block">S'inscrire maintenant</Link>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </Layout>
  );
}