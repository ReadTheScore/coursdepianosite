import { Layout } from "@/components/Layout";
import { Link } from "wouter";
import { useListProducts } from "@workspace/api-client-react";
import { useState } from "react";
import { ShoppingCart, Book, Music, Info } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";

export default function Boutique() {
  const [category, setCategory] = useState<string | undefined>(undefined);
  const { data: products, isLoading } = useListProducts(category ? { category } : undefined);
  const { addItem } = useCart();
  const { toast } = useToast();

  const categories = ["Tous", "Livres pédagogiques", "Partitions piano", "Partitions saxophone"];

  const getGlyph = (glyph?: string | null) => {
    switch(glyph) {
      case "book": return <Book className="w-6 h-6" />;
      case "music": return <Music className="w-6 h-6" />;
      default: return <Info className="w-6 h-6" />;
    }
  };

  const handleAddToCart = (product: any, e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating to product page
    addItem(product);
    toast({
      title: "Ajouté au panier",
      description: `${product.name} a été ajouté à votre panier.`,
    });
  };

  return (
    <Layout>
      <div className="bg-ink py-16 border-b border-line">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-12">
            <div className="eyebrow mb-4">Matériel & Partitions</div>
            <h1 className="text-4xl md:text-5xl font-serif text-ivory mb-6">La Boutique</h1>
            <p className="text-ivory/80 text-lg max-w-2xl mx-auto">
              Sélection d'ouvrages pédagogiques et de partitions recommandés par nos professeurs.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat === "Tous" ? undefined : cat)}
                className={`px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-colors ${
                  (cat === "Tous" && !category) || cat === category
                    ? "bg-brass text-ink"
                    : "bg-ink-2 text-ivory/70 hover:bg-ink-2/80 hover:text-ivory border border-line"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="dark-card h-80 bg-ink-2"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products?.map((product) => (
                <Link key={product.id} href={`/boutique/${product.id}`}>
                  <div className="dark-card p-6 h-full flex flex-col hover:border-brass/50 transition-colors group cursor-pointer relative overflow-hidden">
                    {!product.inStock && (
                      <div className="absolute top-0 right-0 bg-burgundy text-ivory text-[10px] font-mono uppercase px-3 py-1 font-bold">
                        Rupture
                      </div>
                    )}
                    
                    <div className="flex justify-center mb-6 pt-4 pb-8 border-b border-line/50 text-brass">
                      {getGlyph(product.imageGlyph)}
                    </div>
                    
                    <div className="eyebrow mb-2">{product.category}</div>
                    <h2 className="text-xl font-serif text-ivory mb-2 group-hover:text-brass transition-colors line-clamp-2">
                      {product.name}
                    </h2>
                    <p className="text-ivory/60 text-sm mb-6 line-clamp-2 flex-grow">
                      {product.description}
                    </p>
                    
                    <div className="flex items-center justify-between mt-auto">
                      <div className="font-mono text-brass text-lg">
                        {product.price.toFixed(2)} $
                      </div>
                      
                      <button 
                        onClick={(e) => handleAddToCart(product, e)}
                        disabled={!product.inStock}
                        className={`p-2 rounded-full transition-colors ${
                          product.inStock 
                            ? "bg-ink-2 hover:bg-brass hover:text-ink text-ivory border border-line" 
                            : "bg-ink-2/50 text-ivory/30 cursor-not-allowed border border-line/30"
                        }`}
                        aria-label="Ajouter au panier"
                      >
                        <ShoppingCart className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
          
          {products?.length === 0 && (
            <div className="text-center py-12 text-ivory/60">
              Aucun produit trouvé pour cette catégorie.
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}