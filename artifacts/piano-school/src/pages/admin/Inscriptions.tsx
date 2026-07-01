import { useState } from "react";
import { 
  useAdminListRegistrations, 
  useAdminUpdateRegistration, 
  useAdminDeleteRegistration,
  getAdminListRegistrationsQueryKey 
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { AdminRegistration } from "@workspace/api-client-react";

export default function Inscriptions() {
  const [statusFilter, setStatusFilter] = useState<string>("");
  const { data: registrations, isLoading } = useAdminListRegistrations({ status: statusFilter || undefined });
  const [selectedRegistration, setSelectedRegistration] = useState<AdminRegistration | null>(null);

  const queryClient = useQueryClient();
  const updateMutation = useAdminUpdateRegistration();
  const deleteMutation = useAdminDeleteRegistration();

  const handleStatusChange = (id: number, newStatus: string) => {
    updateMutation.mutate(
      { id, data: { status: newStatus } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getAdminListRegistrationsQueryKey({ status: statusFilter || undefined }) });
        }
      }
    );
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cette inscription ?")) {
      deleteMutation.mutate({ id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getAdminListRegistrationsQueryKey({ status: statusFilter || undefined }) });
          if (selectedRegistration?.id === id) setSelectedRegistration(null);
        }
      });
    }
  };

  const statusColors: Record<string, string> = {
    nouveau: "bg-brass text-ink",
    contacte: "bg-slate-200 text-slate-800",
    confirme: "bg-[#2d6a4f] text-white",
    annule: "bg-burgundy text-white"
  };

  if (isLoading) {
    return <div className="p-8 font-sans text-text-dark">Chargement...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-serif text-text-dark">Inscriptions</h2>
        <div className="flex gap-4">
          <select 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-white border border-line/20 rounded px-3 py-2 text-sm font-sans text-text-dark focus:outline-none focus:border-brass"
          >
            <option value="">Tous les statuts</option>
            <option value="nouveau">Nouveau</option>
            <option value="contacte">Contacté</option>
            <option value="confirme">Confirmé</option>
            <option value="annule">Annulé</option>
          </select>
        </div>
      </div>

      <div className="bg-white border border-line/20 rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-sm">
            <thead className="bg-ink text-ivory">
              <tr>
                <th className="px-6 py-4 font-medium">Nom</th>
                <th className="px-6 py-4 font-medium">Courriel</th>
                <th className="px-6 py-4 font-medium">Cours</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Statut</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/10">
              {registrations?.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-text-dark/50 font-sans">
                    Aucune inscription trouvée.
                  </td>
                </tr>
              ) : (
                registrations?.map((reg) => (
                  <tr key={reg.id} className="hover:bg-ivory/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-text-dark">{reg.fullName}</td>
                    <td className="px-6 py-4 text-text-dark">{reg.email}</td>
                    <td className="px-6 py-4 text-text-dark">{reg.course} <span className="text-text-dark/50">({reg.format})</span></td>
                    <td className="px-6 py-4 text-text-dark">{new Date(reg.createdAt).toLocaleDateString('fr-CA')}</td>
                    <td className="px-6 py-4">
                      <select
                        value={reg.status}
                        onChange={(e) => handleStatusChange(reg.id, e.target.value)}
                        className={`text-xs font-mono rounded px-2 py-1 uppercase font-bold focus:outline-none cursor-pointer appearance-none ${statusColors[reg.status] || "bg-gray-200 text-gray-800"}`}
                        data-testid={`status-select-${reg.id}`}
                      >
                        <option value="nouveau">NOUVEAU</option>
                        <option value="contacte">CONTACTÉ</option>
                        <option value="confirme">CONFIRMÉ</option>
                        <option value="annule">ANNULÉ</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-right space-x-3">
                      <button 
                        onClick={() => setSelectedRegistration(reg)}
                        className="text-brass-dark hover:text-brass font-medium transition-colors"
                        data-testid={`view-reg-${reg.id}`}
                      >
                        Voir
                      </button>
                      <button 
                        onClick={() => handleDelete(reg.id)}
                        className="text-burgundy/80 hover:text-burgundy font-medium transition-colors"
                        data-testid={`delete-reg-${reg.id}`}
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

      {selectedRegistration && (
        <RegistrationDetailModal 
          registration={selectedRegistration} 
          onClose={() => setSelectedRegistration(null)} 
          onDelete={() => handleDelete(selectedRegistration.id)}
        />
      )}
    </div>
  );
}

function RegistrationDetailModal({ registration, onClose, onDelete }: { registration: AdminRegistration, onClose: () => void, onDelete: () => void }) {
  return (
    <div className="fixed inset-0 bg-ink/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-line/10 flex justify-between items-center">
          <h3 className="text-xl font-serif text-text-dark">Détails de l'inscription</h3>
          <button onClick={onClose} className="text-text-dark/50 hover:text-text-dark">Fermer</button>
        </div>
        
        <div className="p-6 space-y-6 font-sans text-text-dark">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-text-dark/60 font-medium">Élève</p>
              <p className="text-lg font-medium">{registration.fullName}</p>
              {registration.age && <p className="text-sm">Âge: {registration.age}</p>}
            </div>
            <div>
              <p className="text-sm text-text-dark/60 font-medium">Contact</p>
              <p className="text-sm">{registration.email}</p>
              <p className="text-sm">{registration.phone}</p>
            </div>
            <div>
              <p className="text-sm text-text-dark/60 font-medium">Cours demandé</p>
              <p className="text-sm capitalize">{registration.course}</p>
              <p className="text-sm capitalize">Format: {registration.format}</p>
              <p className="text-sm capitalize">Niveau: {registration.level}</p>
            </div>
            <div>
              <p className="text-sm text-text-dark/60 font-medium">Disponibilités</p>
              <p className="text-sm">{registration.availability || "Non spécifié"}</p>
            </div>
          </div>
          
          {registration.message && (
            <div>
              <p className="text-sm text-text-dark/60 font-medium mb-1">Message</p>
              <div className="bg-ivory-2 p-4 rounded text-sm border border-line/20 whitespace-pre-wrap">
                {registration.message}
              </div>
            </div>
          )}
          
          <div className="flex justify-between pt-6 border-t border-line/10">
            <button 
              onClick={onDelete}
              className="text-burgundy text-sm font-medium hover:underline"
            >
              Supprimer l'inscription
            </button>
            <div className="flex gap-3">
              <button onClick={onClose} className="px-4 py-2 font-sans text-sm text-text-dark hover:bg-line/5 rounded transition-colors">
                Fermer
              </button>
              <a 
                href={`mailto:${registration.email}?subject=Suite à votre inscription - École de Piano`}
                className="btn-primary text-sm inline-block"
              >
                Répondre par courriel
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
