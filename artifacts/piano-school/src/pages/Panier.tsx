import { Layout } from "@/components/Layout";
import { Link } from "wouter";
import { useCart } from "@/contexts/CartContext";
import { Trash2, Plus, Minus } from "lucide-react";
import { useState } from "react";

export default function Panier() {
  const { items, updateQuantity, removeItem, clearCart, totalPrice } = useCart();
  const [isSuccess, setIsSuccess] = useState(false);

  const handleCheckout = () => {
    setIsSuccess(true);
    clearCart();
  };

  return (
    <Layout>
      <div className="bg-ink py-16 min-h-[80vh]">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-serif text-ivory mb-4">Votre Panier</h1>
            {!isSuccess && items.length > 0 && (
              <p className="text-ivory/70 font-mono text-sm uppercase tracking-wider">
                {items.length} {items.length === 1 ? 'article' : 'articles'}
              </p>
            )}
          </div>

          {isSuccess ? (
            <div className="dark-card p-10 text-center border-brass/30 max-w-2xl mx-auto">
              <div className="w-16 h-16 bg-brass/20 text-brass rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">✓</div>
              <h2 className="text-2xl font-serif text-brass mb-4">Commande reçue !</h2>
              <p className="text-ivory/80 text-lg mb-8">Nous vous contacterons très prochainement pour le paiement et la livraison.</p>
              <Link href="/boutique" className="btn-ghost inline-block">Retour à la boutique</Link>
            </div>
          ) : items.length === 0 ? (
            <div className="dark-card p-12 text-center max-w-2xl mx-auto">
              <p className="text-ivory/70 text-lg mb-8">Votre panier est vide.</p>
              <Link href="/boutique" className="btn-primary inline-block">Visiter la boutique</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                {items.map((item) => (
                  <div key={item.product.id} className="dark-card p-4 sm:p-6 flex flex-col sm:flex-row gap-4 items-center sm:items-start relative">
                    <button 
                      onClick={() => removeItem(item.product.id)}
                      className="absolute top-4 right-4 text-ivory/40 hover:text-red-400 transition-colors"
                      aria-label="Supprimer"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                    
                    <div className="flex-1 text-center sm:text-left pr-8">
                      <div className="eyebrow mb-1">{item.product.category}</div>
                      <h3 className="text-lg font-serif text-ivory mb-2">{item.product.name}</h3>
                      <div className="font-mono text-brass">{item.product.price.toFixed(2)} $</div>
                    </div>
                    
                    <div className="flex items-center gap-4 bg-ink-2 rounded-md border border-line p-1 mt-4 sm:mt-0">
                      <button 
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="p-2 text-ivory/70 hover:text-ivory transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-mono text-ivory w-6 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="p-2 text-ivory/70 hover:text-ivory transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="lg:col-span-1">
                <div className="dark-card p-6 sticky top-24">
                  <h3 className="font-serif text-xl text-ivory mb-6 border-b border-line pb-4">Résumé</h3>
                  
                  <div className="space-y-3 mb-6 font-sans text-sm text-ivory/80">
                    <div className="flex justify-between">
                      <span>Sous-total</span>
                      <span className="font-mono">{totalPrice.toFixed(2)} $</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Taxes estimées</span>
                      <span className="font-mono">{(totalPrice * 0.14975).toFixed(2)} $</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center border-t border-line pt-4 mb-8">
                    <span className="font-serif text-lg text-ivory">Total</span>
                    <span className="font-mono text-brass text-xl">{(totalPrice * 1.14975).toFixed(2)} $</span>
                  </div>
                  
                  <button 
                    onClick={handleCheckout}
                    className="btn-primary w-full py-3 text-center"
                  >
                    Valider la commande
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}