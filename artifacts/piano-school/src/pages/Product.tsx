import { Layout } from "@/components/Layout";
import { Link, useRoute } from "wouter";
import { useGetProduct, getGetProductQueryKey } from "@workspace/api-client-react";
import { Book, Music, Info, ShoppingCart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";

export default function Product() {
  const [, params] = useRoute("/boutique/:id");
  const id = params?.id ? parseInt(params.id) : 0;
  
  const { data: product, isLoading } = useGetProduct(id, { 
    query: { 
      enabled: !!id, 
      queryKey: getGetProductQueryKey(id) 
    } 
  });

  const { addItem } = useCart();
  const { toast } = useToast();

  const getGlyph = (glyph?: string | null) => {
    switch(glyph) {
      case "book": return <Book className="w-16 h-16" />;
      case "music": return <Music className="w-16 h-16" />;
      default: return <Info className="w-16 h-16" />;
    }
  };

  const handleAddToCart = () => {
    if (product) {
      addItem(product);
      toast({
        title: "Ajouté au panier",
        description: `${product.name} a été ajouté à votre panier.`,
      });
    }
  };

  return (
    <Layout>
      <div className="bg-ink py-12 min-h-[80vh]">
        <div className="container mx-auto px-4 max-w-5xl">
          <Link href="/boutique" className="inline-flex items-center gap-2 text-ivory/60 hover:text-brass font-mono text-xs uppercase tracking-wider mb-10 transition-colors">
            &larr; Retour à la boutique
          </Link>
          
          {isLoading ? (
            <div className="animate-pulse grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="aspect-square bg-ink-2 rounded-xl"></div>
              <div className="space-y-6">
                <div className="h-4 w-24 bg-ink-2 rounded"></div>
                <div className="h-12 w-3/4 bg-ink-2 rounded"></div>
                <div className="h-8 w-32 bg-ink-2 rounded"></div>
                <div className="h-32 w-full bg-ink-2 rounded mt-8"></div>
              </div>
            </div>
          ) : product ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
              <div className="bg-ink-2 rounded-2xl border border-line aspect-square flex items-center justify-center text-brass shadow-2xl relative">
                {!product.inStock && (
                  <div className="absolute top-4 right-4 bg-burgundy text-ivory text-xs font-mono uppercase px-4 py-2 font-bold rounded">
                    Rupture de stock
                  </div>
                )}
                {getGlyph(product.imageGlyph)}
              </div>
              
              <div className="flex flex-col justify-center">
                <div className="eyebrow mb-2">{product.category}</div>
                <h1 className="text-3xl md:text-5xl font-serif text-ivory mb-6 leading-tight">
                  {product.name}
                </h1>
                <div className="font-mono text-brass text-3xl mb-8">
                  {product.price.toFixed(2)} $
                </div>
                
                <div className="prose prose-ivory prose-p:text-ivory/70 mb-10">
                  <p className="text-lg mb-4">{product.description}</p>
                  {product.longDescription && (
                    <p className="text-base">{product.longDescription}</p>
                  )}
                </div>
                
                <button 
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className={`flex items-center justify-center gap-3 py-4 text-lg font-bold rounded-md transition-all ${
                    product.inStock 
                      ? "bg-brass text-ink hover:bg-brass/90" 
                      : "bg-ink-2 text-ivory/30 cursor-not-allowed border border-line"
                  }`}
                >
                  <ShoppingCart className="w-5 h-5" />
                  {product.inStock ? "Ajouter au panier" : "Non disponible"}
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-20">
              <h1 className="text-3xl font-serif text-ivory mb-4">Produit introuvable</h1>
              <Link href="/boutique" className="btn-primary inline-block">Retour à la boutique</Link>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}