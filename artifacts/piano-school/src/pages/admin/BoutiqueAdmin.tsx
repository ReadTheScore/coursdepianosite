import { useState } from "react";
import { 
  useAdminListProducts, 
  useAdminCreateProduct, 
  useAdminUpdateProduct, 
  useAdminDeleteProduct,
  getAdminListProductsQueryKey
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { AdminProduct } from "@workspace/api-client-react";

export default function BoutiqueAdmin() {
  const { data: products, isLoading } = useAdminListProducts();
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const queryClient = useQueryClient();
  const deleteMutation = useAdminDeleteProduct();

  const handleDelete = (id: number) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce produit ?")) {
      deleteMutation.mutate({ id }, {
        onSuccess: () => queryClient.invalidateQueries({ queryKey: getAdminListProductsQueryKey() })
      });
    }
  };

  if (isLoading) {
    return <div className="p-8 font-sans text-text-dark">Chargement...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-serif text-text-dark">Boutique</h2>
        <button 
          onClick={() => setIsAdding(true)}
          className="btn-primary text-sm"
          data-testid="add-product-btn"
        >
          Ajouter un produit
        </button>
      </div>

      <div className="bg-white border border-line/20 rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-sm">
            <thead className="bg-ink text-ivory">
              <tr>
                <th className="px-6 py-4 font-medium w-16">Glyphe</th>
                <th className="px-6 py-4 font-medium">Nom</th>
                <th className="px-6 py-4 font-medium">Catégorie</th>
                <th className="px-6 py-4 font-medium">Prix</th>
                <th className="px-6 py-4 font-medium">Stock</th>
                <th className="px-6 py-4 font-medium">Statut</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/10">
              {products?.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-text-dark/50">Aucun produit</td>
                </tr>
              ) : (
                products?.map((product) => (
                  <tr key={product.id} className="hover:bg-ivory/50 transition-colors">
                    <td className="px-6 py-4 text-xl">{product.imageGlyph || "📦"}</td>
                    <td className="px-6 py-4 font-medium text-text-dark">{product.name}</td>
                    <td className="px-6 py-4 text-text-dark">{product.category}</td>
                    <td className="px-6 py-4 font-mono text-brass-dark">${product.price.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <span className={`font-mono ${product.stockQuantity <= 5 ? "text-burgundy font-bold" : "text-text-dark"}`}>
                        {product.stockQuantity}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-2 py-1 text-xs font-mono rounded uppercase ${
                        product.status === "publie" ? "bg-green-100 text-green-800" : "bg-gray-200 text-gray-800"
                      }`}>
                        {product.status === "publie" ? "PUBLIÉ" : "BROUILLON"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-3">
                      <button 
                        onClick={() => setEditingProduct(product)}
                        className="text-brass-dark hover:text-brass font-medium transition-colors"
                      >
                        Modifier
                      </button>
                      <button 
                        onClick={() => handleDelete(product.id)}
                        className="text-burgundy/80 hover:text-burgundy font-medium transition-colors"
                      >
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {(isAdding || editingProduct) && (
        <ProductFormModal 
          product={editingProduct} 
          onClose={() => { setIsAdding(false); setEditingProduct(null); }} 
        />
      )}
    </div>
  );
}

function ProductFormModal({ product, onClose }: { product: AdminProduct | null, onClose: () => void }) {
  const queryClient = useQueryClient();
  const createMutation = useAdminCreateProduct();
  const updateMutation = useAdminUpdateProduct();
  
  const [formData, setFormData] = useState({
    name: product?.name || "",
    price: product?.price || 0,
    category: product?.category || "",
    description: product?.description || "",
    longDescription: product?.longDescription || "",
    imageGlyph: product?.imageGlyph || "",
    stockQuantity: product?.stockQuantity ?? 10,
    status: product?.status || "brouillon"
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dataToSubmit = { ...formData, price: Number(formData.price), stockQuantity: Number(formData.stockQuantity) };
    
    if (product) {
      updateMutation.mutate(
        { id: product.id, data: dataToSubmit },
        { onSuccess: handleSuccess }
      );
    } else {
      createMutation.mutate(
        { data: dataToSubmit },
        { onSuccess: handleSuccess }
      );
    }
  };

  const handleSuccess = () => {
    queryClient.invalidateQueries({ queryKey: getAdminListProductsQueryKey() });
    onClose();
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="fixed inset-0 bg-ink/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-line/10 flex justify-between items-center">
          <h3 className="text-xl font-serif text-text-dark">
            {product ? "Modifier le produit" : "Ajouter un produit"}
          </h3>
          <button onClick={onClose} className="text-text-dark/50 hover:text-text-dark">Fermer</button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-sans text-text-dark font-medium">Nom du produit</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-ivory-2 border border-line/20 rounded px-3 py-2 text-text-dark font-sans"
                required
              />
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm font-sans text-text-dark font-medium">Prix ($)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                className="w-full bg-ivory-2 border border-line/20 rounded px-3 py-2 text-text-dark font-mono"
                required
              />
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm font-sans text-text-dark font-medium">Quantité en stock</label>
              <input
                type="number"
                min="0"
                value={formData.stockQuantity}
                onChange={(e) => setFormData({ ...formData, stockQuantity: parseInt(e.target.value, 10) })}
                className="w-full bg-ivory-2 border border-line/20 rounded px-3 py-2 text-text-dark font-mono"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-sans text-text-dark font-medium">Catégorie</label>
              <input
                type="text"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full bg-ivory-2 border border-line/20 rounded px-3 py-2 text-text-dark font-sans"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-sans text-text-dark font-medium">Glyphe (Image/Emoji)</label>
              <input
                type="text"
                value={formData.imageGlyph}
                onChange={(e) => setFormData({ ...formData, imageGlyph: e.target.value })}
                className="w-full bg-ivory-2 border border-line/20 rounded px-3 py-2 text-text-dark font-sans"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-sans text-text-dark font-medium">Description Courte</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-ivory-2 border border-line/20 rounded px-3 py-2 text-text-dark font-sans"
              rows={2}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-sans text-text-dark font-medium">Description Longue</label>
            <textarea
              value={formData.longDescription}
              onChange={(e) => setFormData({ ...formData, longDescription: e.target.value })}
              className="w-full bg-ivory-2 border border-line/20 rounded px-3 py-2 text-text-dark font-sans"
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-sans text-text-dark font-medium">Statut</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full bg-ivory-2 border border-line/20 rounded px-3 py-2 text-text-dark font-sans"
            >
              <option value="brouillon">Brouillon</option>
              <option value="publie">Publié</option>
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t border-line/10">
            <button 
              type="button" 
              onClick={onClose}
              className="px-4 py-2 font-sans text-sm text-text-dark hover:bg-line/5 rounded transition-colors"
            >
              Annuler
            </button>
            <button 
              type="submit"
              disabled={isPending}
              className="btn-primary text-sm"
            >
              {isPending ? "Enregistrement..." : "Enregistrer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
