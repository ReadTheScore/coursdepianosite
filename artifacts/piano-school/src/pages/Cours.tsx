import { Layout } from "@/components/Layout";
import { Link } from "wouter";

export default function Cours() {
  const courses = [
    {
      id: "piano",
      title: "Piano Digital",
      description: "Apprentissage classique et moderne adapté à votre rythme. Technique, interprétation et musicalité sur instruments numériques dernière génération. Une approche qui valorise l'expression personnelle tout en bâtissant des fondations solides.",
      ages: "Enfants (dès 6 ans), adolescents et adultes",
      formats: "Studio à Acton Vale / En ligne",
      levels: "Débutant à avancé",
      duration: "30, 45 ou 60 minutes",
    },
    {
      id: "saxophone",
      title: "Saxophone",
      description: "Maîtrisez le souffle, l'embouchure et le phrasé. Du jazz au classique en passant par la musique populaire, développez votre propre voix instrumentale. Travail sur la justesse, le rythme et l'improvisation.",
      ages: "Enfants (dès 10 ans), adolescents et adultes",
      formats: "Studio à Acton Vale / En ligne",
      levels: "Débutant à avancé",
      duration: "45 ou 60 minutes",
    },
    {
      id: "lecture-notes",
      title: "Lecture de notes rapide",
      description: "Déchiffrez les partitions avec aisance. Une méthode progressive et éprouvée pour lire la musique couramment sans hésitation. Idéal comme complément à votre instrument ou pour les choristes.",
      ages: "Tous âges",
      formats: "Studio à Acton Vale / En ligne",
      levels: "Débutant à intermédiaire",
      duration: "30 minutes",
    }
  ];

  return (
    <Layout>
      <div className="bg-ink py-16 border-b border-line">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <div className="eyebrow mb-4">Nos Formations</div>
          <h1 className="text-4xl md:text-5xl font-serif text-ivory mb-6">Des cours adaptés à <span className="text-brass italic">votre rythme</span></h1>
          <p className="text-ivory/80 text-lg">Choisissez le parcours qui correspond à vos aspirations musicales.</p>
        </div>
      </div>

      <div className="bg-ivory-2 py-16">
        <div className="container mx-auto px-4 max-w-4xl flex flex-col gap-12">
          {courses.map((course, index) => (
            <div key={course.id} className={`dark-card p-8 md:p-12 shadow-xl ${index % 2 !== 0 ? 'md:ml-12' : 'md:mr-12'}`}>
              <h2 className="text-3xl font-serif text-brass mb-4">{course.title}</h2>
              <p className="text-ivory/80 mb-8 text-lg leading-relaxed">{course.description}</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 font-sans text-sm">
                <div>
                  <div className="eyebrow mb-1">Âge</div>
                  <div className="text-ivory">{course.ages}</div>
                </div>
                <div>
                  <div className="eyebrow mb-1">Formats</div>
                  <div className="text-ivory">{course.formats}</div>
                </div>
                <div>
                  <div className="eyebrow mb-1">Niveaux</div>
                  <div className="text-ivory">{course.levels}</div>
                </div>
                <div>
                  <div className="eyebrow mb-1">Durée</div>
                  <div className="text-ivory">{course.duration}</div>
                </div>
              </div>

              <div className="pt-6 border-t border-line">
                <Link href={`/inscription?cours=${course.id}`} className="btn-primary inline-block">
                  S'inscrire à ce cours
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}