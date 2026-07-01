import { useState, useEffect } from "react";
import { 
  useAdminGetSettings, 
  useAdminUpdateSettings, 
  useAdminChangePassword,
  getAdminGetSettingsQueryKey 
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

export default function Parametres() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  // Settings Section
  const { data: settings, isLoading } = useAdminGetSettings();
  const updateSettingsMutation = useAdminUpdateSettings();
  
  const [contactEmail, setContactEmail] = useState("");
  const [registrationEnabled, setRegistrationEnabled] = useState(true);

  useEffect(() => {
    if (settings) {
      setContactEmail(settings.contactEmail);
      setRegistrationEnabled(settings.registrationEnabled);
    }
  }, [settings]);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettingsMutation.mutate(
      { data: { contactEmail, registrationEnabled } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getAdminGetSettingsQueryKey() });
          toast({
            title: "Paramètres enregistrés",
            description: "Les paramètres ont été mis à jour avec succès.",
          });
        },
        onError: () => {
          toast({
            title: "Erreur",
            description: "Impossible de mettre à jour les paramètres.",
            variant: "destructive",
          });
        }
      }
    );
  };

  // Password Section
  const passwordMutation = useAdminChangePassword();
  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const handleSavePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwords.newPassword !== passwords.confirmPassword) {
      toast({
        title: "Erreur",
        description: "Les nouveaux mots de passe ne correspondent pas.",
        variant: "destructive",
      });
      return;
    }

    passwordMutation.mutate(
      { data: { currentPassword: passwords.currentPassword, newPassword: passwords.newPassword } },
      {
        onSuccess: () => {
          setPasswords({ currentPassword: "", newPassword: "", confirmPassword: "" });
          toast({
            title: "Mot de passe modifié",
            description: "Votre mot de passe a été mis à jour avec succès.",
          });
        },
        onError: () => {
          toast({
            title: "Erreur",
            description: "L'ancien mot de passe est incorrect.",
            variant: "destructive",
          });
        }
      }
    );
  };

  if (isLoading) {
    return <div className="p-8 font-sans text-text-dark">Chargement...</div>;
  }

  return (
    <div className="space-y-8 max-w-3xl">
      <h2 className="text-3xl font-serif text-text-dark mb-6">Paramètres</h2>

      {/* General Settings */}
      <div className="bg-white border border-line/20 rounded-lg shadow-sm overflow-hidden">
        <div className="p-6 border-b border-line/10">
          <h3 className="text-xl font-serif text-text-dark">Paramètres du site</h3>
        </div>
        <form onSubmit={handleSaveSettings} className="p-6 space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-sans text-text-dark font-medium">
              Courriel de réception pour formulaires
            </label>
            <input
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              className="w-full max-w-md bg-ivory-2 border border-line/20 rounded px-3 py-2 text-text-dark font-sans"
              required
            />
            <p className="text-xs text-text-dark/60 mt-1">
              Les messages de contact et inscriptions seront envoyés à cette adresse.
            </p>
          </div>

          <div className="pt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={registrationEnabled}
                onChange={(e) => setRegistrationEnabled(e.target.checked)}
                className="rounded border-line/20 text-brass focus:ring-brass w-4 h-4"
              />
              <span className="text-sm font-sans text-text-dark font-medium">Activer les inscriptions aux cours</span>
            </label>
          </div>

          <div className="pt-4 border-t border-line/10">
            <button 
              type="submit"
              disabled={updateSettingsMutation.isPending}
              className="btn-primary text-sm"
            >
              {updateSettingsMutation.isPending ? "Enregistrement..." : "Enregistrer les paramètres"}
            </button>
          </div>
        </form>
      </div>

      {/* Password Reset */}
      <div className="bg-white border border-line/20 rounded-lg shadow-sm overflow-hidden">
        <div className="p-6 border-b border-line/10">
          <h3 className="text-xl font-serif text-text-dark">Changer le mot de passe</h3>
        </div>
        <form onSubmit={handleSavePassword} className="p-6 space-y-6">
          <div className="space-y-2 max-w-md">
            <label className="block text-sm font-sans text-text-dark font-medium">Mot de passe actuel</label>
            <input
              type="password"
              value={passwords.currentPassword}
              onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
              className="w-full bg-ivory-2 border border-line/20 rounded px-3 py-2 text-text-dark font-sans"
              required
            />
          </div>
          
          <div className="space-y-2 max-w-md">
            <label className="block text-sm font-sans text-text-dark font-medium">Nouveau mot de passe</label>
            <input
              type="password"
              value={passwords.newPassword}
              onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
              className="w-full bg-ivory-2 border border-line/20 rounded px-3 py-2 text-text-dark font-sans"
              required
              minLength={6}
            />
          </div>

          <div className="space-y-2 max-w-md">
            <label className="block text-sm font-sans text-text-dark font-medium">Confirmer le nouveau mot de passe</label>
            <input
              type="password"
              value={passwords.confirmPassword}
              onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })}
              className="w-full bg-ivory-2 border border-line/20 rounded px-3 py-2 text-text-dark font-sans"
              required
              minLength={6}
            />
          </div>

          <div className="pt-4 border-t border-line/10">
            <button 
              type="submit"
              disabled={passwordMutation.isPending}
              className="btn-primary text-sm"
            >
              {passwordMutation.isPending ? "Mise à jour..." : "Mettre à jour le mot de passe"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
