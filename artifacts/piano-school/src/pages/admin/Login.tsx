import { useState } from "react";
import { useLocation } from "wouter";
import { useAdminLogin } from "@workspace/api-client-react";
import { useAdminAuth } from "../../contexts/AdminAuthContext";

export default function Login() {
  const [, setLocation] = useLocation();
  const { setAdmin } = useAdminAuth();
  const loginMutation = useAdminLogin();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    loginMutation.mutate({ data: { email, password } }, {
      onSuccess: (data) => {
        setAdmin(data);
        setLocation("/admin");
      },
      onError: () => {
        setError("Identifiants invalides");
      }
    });
  };

  return (
    <div className="min-h-screen bg-ink flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-ink-2 border border-line rounded-lg p-8 shadow-2xl">
        <div className="text-center mb-8">
          <p className="eyebrow mb-2">Espace Administration</p>
          <h1 className="text-3xl font-serif text-ivory">Connexion</h1>
        </div>

        {error && (
          <div className="bg-burgundy/20 border border-burgundy/50 text-ivory p-3 rounded text-sm mb-6 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-sans text-ivory/80 mb-2">
              Courriel
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-ink border border-line rounded px-4 py-2.5 text-ivory font-sans focus:outline-none focus:border-brass transition-colors"
              required
              data-testid="login-email"
            />
          </div>

          <div>
            <label className="block text-sm font-sans text-ivory/80 mb-2">
              Mot de passe
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-ink border border-line rounded px-4 py-2.5 text-ivory font-sans focus:outline-none focus:border-brass transition-colors"
              required
              data-testid="login-password"
            />
          </div>

          <button
            type="submit"
            className="w-full btn-primary mt-4 py-3"
            disabled={loginMutation.isPending}
            data-testid="login-submit"
          >
            {loginMutation.isPending ? "Connexion..." : "Se connecter"}
          </button>
        </form>
      </div>
    </div>
  );
}
