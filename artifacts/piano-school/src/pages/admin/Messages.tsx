import { useState } from "react";
import { 
  useAdminListContacts, 
  useAdminUpdateContact,
  getAdminListContactsQueryKey 
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { AdminContact } from "@workspace/api-client-react";

export default function Messages() {
  const [activeTab, setActiveTab] = useState<"tous" | "non_lus">("tous");
  const { data: contacts, isLoading } = useAdminListContacts({ 
    status: activeTab === "non_lus" ? "non_lu" : undefined 
  });
  const [selectedMessage, setSelectedMessage] = useState<AdminContact | null>(null);

  const queryClient = useQueryClient();
  const updateMutation = useAdminUpdateContact();

  const handleUpdateStatus = (id: number, newStatus: string) => {
    updateMutation.mutate(
      { id, data: { status: newStatus } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getAdminListContactsQueryKey() });
          queryClient.invalidateQueries({ queryKey: ["/api/dashboard"] }); // Refresh unread count
          if (selectedMessage && selectedMessage.id === id) {
            setSelectedMessage({ ...selectedMessage, status: newStatus });
          }
        }
      }
    );
  };

  const statusColors: Record<string, string> = {
    non_lu: "bg-brass text-ink",
    lu: "bg-slate-200 text-slate-800",
    repondu: "bg-[#2d6a4f] text-white",
  };

  if (isLoading) {
    return <div className="p-8 font-sans text-text-dark">Chargement...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-line/10 pb-4">
        <h2 className="text-3xl font-serif text-text-dark">Messages</h2>
        <div className="flex gap-2">
          <button 
            onClick={() => setActiveTab("tous")}
            className={`px-4 py-2 text-sm font-sans rounded-md transition-colors ${
              activeTab === "tous" ? "bg-ink text-ivory" : "bg-white text-text-dark hover:bg-ivory-2"
            }`}
          >
            Tous les messages
          </button>
          <button 
            onClick={() => setActiveTab("non_lus")}
            className={`px-4 py-2 text-sm font-sans rounded-md transition-colors ${
              activeTab === "non_lus" ? "bg-ink text-ivory" : "bg-white text-text-dark hover:bg-ivory-2"
            }`}
          >
            Non lus
          </button>
        </div>
      </div>

      <div className="bg-white border border-line/20 rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-sm">
            <thead className="bg-ink text-ivory">
              <tr>
                <th className="px-6 py-4 font-medium">De</th>
                <th className="px-6 py-4 font-medium">Sujet</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Statut</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/10">
              {contacts?.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-text-dark/50 font-sans">
                    Aucun message.
                  </td>
                </tr>
              ) : (
                contacts?.map((contact) => (
                  <tr 
                    key={contact.id} 
                    className={`hover:bg-ivory/50 transition-colors cursor-pointer ${
                      contact.status === "non_lu" ? "font-medium border-l-4 border-l-brass bg-ivory-2/50" : "border-l-4 border-l-transparent"
                    }`}
                    onClick={() => setSelectedMessage(contact)}
                  >
                    <td className="px-6 py-4 text-text-dark">
                      <div>{contact.name}</div>
                      <div className="text-xs text-text-dark/60 font-normal">{contact.email}</div>
                    </td>
                    <td className="px-6 py-4 text-text-dark max-w-xs truncate">{contact.subject}</td>
                    <td className="px-6 py-4 text-text-dark">{new Date(contact.createdAt).toLocaleDateString('fr-CA')}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-2 py-1 text-xs font-mono rounded uppercase ${statusColors[contact.status] || "bg-gray-200"}`}>
                        {contact.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-brass-dark hover:text-brass transition-colors">Voir</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedMessage && (
        <div className="fixed inset-0 bg-ink/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col">
            <div className="p-6 border-b border-line/10 flex justify-between items-center shrink-0">
              <h3 className="text-xl font-serif text-text-dark">Message</h3>
              <div className="flex items-center gap-4">
                <span className={`px-2 py-1 text-xs font-mono rounded uppercase ${statusColors[selectedMessage.status]}`}>
                  {selectedMessage.status.replace('_', ' ')}
                </span>
                <button onClick={() => setSelectedMessage(null)} className="text-text-dark/50 hover:text-text-dark">Fermer</button>
              </div>
            </div>
            
            <div className="p-6 overflow-y-auto font-sans text-text-dark">
              <div className="mb-6 bg-ivory-2 p-4 rounded-lg border border-line/10">
                <div className="grid grid-cols-[80px_1fr] gap-2 text-sm mb-2">
                  <span className="text-text-dark/60">De :</span>
                  <span className="font-medium">{selectedMessage.name} &lt;{selectedMessage.email}&gt;</span>
                  
                  <span className="text-text-dark/60">Date :</span>
                  <span>{new Date(selectedMessage.createdAt).toLocaleString('fr-CA')}</span>
                  
                  <span className="text-text-dark/60">Sujet :</span>
                  <span className="font-medium">{selectedMessage.subject}</span>
                </div>
              </div>
              
              <div className="whitespace-pre-wrap bg-white border border-line/20 p-6 rounded-lg shadow-inner min-h-[150px]">
                {selectedMessage.message}
              </div>
            </div>
            
            <div className="p-6 border-t border-line/10 flex justify-between shrink-0 bg-ivory-2/30 rounded-b-lg">
              <div className="flex gap-2">
                {selectedMessage.status === "non_lu" && (
                  <button 
                    onClick={() => handleUpdateStatus(selectedMessage.id, "lu")}
                    className="px-4 py-2 font-sans text-sm border border-line/20 bg-white text-text-dark hover:bg-ivory-2 rounded transition-colors"
                  >
                    Marquer comme lu
                  </button>
                )}
                {selectedMessage.status !== "repondu" && (
                  <button 
                    onClick={() => handleUpdateStatus(selectedMessage.id, "repondu")}
                    className="px-4 py-2 font-sans text-sm border border-[#2d6a4f]/30 bg-green-50 text-[#2d6a4f] hover:bg-green-100 rounded transition-colors"
                  >
                    Marquer comme répondu
                  </button>
                )}
              </div>
              <a 
                href={`mailto:${selectedMessage.email}?subject=RE: ${encodeURIComponent(selectedMessage.subject)}`}
                className="btn-primary text-sm inline-block"
                onClick={() => {
                  if (selectedMessage.status === "non_lu") {
                    handleUpdateStatus(selectedMessage.id, "lu");
                  }
                }}
              >
                Répondre par courriel
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
