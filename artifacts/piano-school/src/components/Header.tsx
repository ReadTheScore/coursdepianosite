import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ShoppingCart } from "lucide-react";
import { useCart } from "../contexts/CartContext";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const { itemCount } = useCart();

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { href: "/", label: "Accueil" },
    { href: "/cours", label: "Cours" },
    { href: "/atelier", label: "Atelier" },
    { href: "/blogue", label: "Blogue" },
    { href: "/boutique", label: "Boutique" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-ink/90 backdrop-blur-md border-b border-line">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="font-serif text-xl md:text-2xl text-ivory tracking-wide">
          Acton Vale <span className="text-brass">·</span> École de Piano
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-sans uppercase tracking-wider hover:text-brass transition-colors ${
                location === link.href ? "text-brass" : "text-ivory/80"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link href="/boutique/panier" className="relative text-ivory hover:text-brass transition-colors">
            <ShoppingCart className="w-5 h-5" />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-burgundy text-ivory text-xs font-mono w-4 h-4 flex items-center justify-center rounded-full">
                {itemCount}
              </span>
            )}
          </Link>
          <Link href="/contact" className="btn-primary font-sans text-sm">
            Nous écrire
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center gap-4">
          <Link href="/boutique/panier" className="relative text-ivory">
            <ShoppingCart className="w-5 h-5" />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-burgundy text-ivory text-xs font-mono w-4 h-4 flex items-center justify-center rounded-full">
                {itemCount}
              </span>
            )}
          </Link>
          <button onClick={toggleMenu} className="text-ivory p-2" aria-label="Menu">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-ink border-b border-line shadow-lg">
          <nav className="flex flex-col py-4 px-6 gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-lg font-serif ${
                  location === link.href ? "text-brass" : "text-ivory"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="btn-primary text-center mt-2"
            >
              Nous écrire
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}