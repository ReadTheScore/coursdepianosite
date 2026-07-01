import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-ink-2 border-t border-line py-12 text-ivory">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-serif text-2xl mb-4 text-brass">École de Piano</h3>
          <p className="font-sans text-ivory/70 text-sm leading-relaxed max-w-xs">
            Un espace chaleureux dédié à l'apprentissage de la musique. Piano digital, saxophone et lecture de notes.
          </p>
        </div>
        
        <div>
          <h4 className="font-mono text-brass-dark text-xs uppercase tracking-widest mb-4">Liens utiles</h4>
          <ul className="flex flex-col gap-2 font-sans text-sm">
            <li><Link href="/cours" className="hover:text-brass transition-colors">Nos cours</Link></li>
            <li><Link href="/atelier" className="hover:text-brass transition-colors">Atelier Lecture</Link></li>
            <li><Link href="/boutique" className="hover:text-brass transition-colors">Boutique</Link></li>
            <li><Link href="/blogue" className="hover:text-brass transition-colors">Blogue</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-brass-dark text-xs uppercase tracking-widest mb-4">Nous joindre</h4>
          <ul className="flex flex-col gap-2 font-sans text-sm text-ivory/80">
            <li>Acton Vale, Québec</li>
            <li>
              <a href="mailto:info@mypianopdf.com" className="text-brass italic hover:underline">
                info@mypianopdf.com
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-6 border-t border-line text-center text-xs font-mono text-ivory/50">
        &copy; {new Date().getFullYear()} École de Piano à Acton Vale. Tous droits réservés.
      </div>
    </footer>
  );
}