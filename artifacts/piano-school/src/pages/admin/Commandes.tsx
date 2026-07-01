import { useState } from "react";
import { 
  useAdminListOrders, 
  useAdminUpdateOrder,
  getAdminListOrdersQueryKey 
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { AdminOrder } from "@workspace/api-client-react";

export default function Commandes() {
  const { data: orders, isLoading } = useAdminListOrders();
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);

  const queryClient = useQueryClient();
  const updateMutation = useAdminUpdateOrder();

  const handleStatusChange = (id: number, newStatus: string) => {
    updateMutation.mutate(
      { id, data: { status: newStatus } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getAdminListOrdersQueryKey() });
        }
      }
    );
  };

  const statusColors: Record<string, string> = {
    recue: "bg-brass text-ink",
    en_traitement: "bg-slate-200 text-slate-800",
    expediee: "bg-purple-100 text-purple-800",
    completee: "bg-[#2d6a4f] text-white",
    annule: "bg-burgundy text-white"
  };

  if (isLoading) {
    return <div className="p-8 font-sans text-text-dark">Chargement...</div>;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-serif text-text-dark">Commandes</h2>

      <div className="bg-white border border-line/20 rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-sm">
            <thead className="bg-ink text-ivory">
              <tr>
                <th className="px-6 py-4 font-medium">N°</th>
                <th className="px-6 py-4 font-medium">Client</th>
                <th className="px-6 py-4 font-medium">Courriel</th>
                <th className="px-6 py-4 font-medium">Nb articles</th>
                <th className="px-6 py-4 font-medium">Total</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Statut</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/10">
              {orders?.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-8 text-center text-text-dark/50 font-sans">
                    Aucune commande trouvée.
                  </td>
                </tr>
              ) : (
                orders?.map((order) => (
                  <tr key={order.id} className="hover:bg-ivory/50 transition-colors">
                    <td className="px-6 py-4 font-mono text-text-dark/70">#{order.id}</td>
                    <td className="px-6 py-4 font-medium text-text-dark">{order.customerName}</td>
                    <td className="px-6 py-4 text-text-dark">{order.customerEmail}</td>
                    <td className="px-6 py-4 text-text-dark text-center">{order.items.length}</td>
                    <td className="px-6 py-4 font-mono text-brass-dark">${order.total.toFixed(2)}</td>
                    <td className="px-6 py-4 text-text-dark">{new Date(order.createdAt).toLocaleDateString('fr-CA')}</td>
                    <td className="px-6 py-4">
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        className={`text-xs font-mono rounded px-2 py-1 uppercase font-bold focus:outline-none cursor-pointer appearance-none ${statusColors[order.status] || "bg-gray-200 text-gray-800"}`}
                      >
                        <option value="recue">REÇUE</option>
                        <option value="en_traitement">EN TRAITEMENT</option>
                        <option value="expediee">EXPÉDIÉE</option>
                        <option value="completee">COMPLÉTÉE</option>
                        <option value="annule">ANNULÉE</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => setSelectedOrder(order)}
                        className="text-brass-dark hover:text-brass font-medium transition-colors"
                      >
                        Voir détail
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedOrder && (
        <OrderDetailModal 
          order={selectedOrder} 
          onClose={() => setSelectedOrder(null)} 
        />
      )}
    </div>
  );
}

function OrderDetailModal({ order, onClose }: { order: AdminOrder, onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-ink/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-line/10 flex justify-between items-center">
          <h3 className="text-xl font-serif text-text-dark">Commande #{order.id}</h3>
          <button onClick={onClose} className="text-text-dark/50 hover:text-text-dark">Fermer</button>
        </div>
        
        <div className="p-6 space-y-6 font-sans text-text-dark">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-text-dark/60 font-medium">Client</p>
              <p className="text-lg font-medium">{order.customerName}</p>
              <p className="text-sm">{order.customerEmail}</p>
            </div>
            <div>
              <p className="text-sm text-text-dark/60 font-medium">Détails de commande</p>
              <p className="text-sm">Date: {new Date(order.createdAt).toLocaleString('fr-CA')}</p>
              <p className="text-sm font-medium uppercase font-mono mt-1">Statut: {order.status.replace('_', ' ')}</p>
            </div>
          </div>
          
          <div className="mt-8">
            <h4 className="text-sm text-text-dark/60 font-medium mb-3 border-b border-line/10 pb-2">Articles commandés</h4>
            <div className="space-y-3">
              {order.items.map((item: any, idx: number) => (
                <div key={idx} className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm bg-ivory-2 px-2 py-1 rounded text-text-dark/70">{item.quantity}x</span>
                    <span className="font-medium text-sm">{item.name}</span>
                  </div>
                  <span className="font-mono text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center pt-4 mt-4 border-t border-line/10">
              <span className="font-medium">Total</span>
              <span className="font-mono text-lg font-bold text-brass-dark">${order.total.toFixed(2)}</span>
            </div>
          </div>
          
          <div className="flex justify-end pt-6 border-t border-line/10">
            <button onClick={onClose} className="px-4 py-2 bg-ivory-2 font-sans text-sm text-text-dark hover:bg-line/10 rounded transition-colors">
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
