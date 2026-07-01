import { Link, useLocation } from "wouter";
import { 
  useAdminMe, 
  useAdminLogout, 
  useAdminDashboard, 
  getAdminMeQueryKey 
} from "@workspace/api-client-react";
import { useAdminAuth } from "../../contexts/AdminAuthContext";
import { LogOut, LayoutDashboard, BookOpen, Users, ShoppingBag, ShoppingCart, Mail, FileText, Settings } from "lucide-react";
import { useEffect } from "react";

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [, setLocation] = useLocation();
  const [location] = useLocation();
  const { setAdmin } = useAdminAuth();

  const { data: adminMe, error, isError } = useAdminMe({
    query: {
      queryKey: getAdminMeQueryKey(),
      retry: false,
    }
  });

  useEffect(() => {
    if (isError) {
      setLocation("/admin/login");
    } else if (adminMe) {
      setAdmin(adminMe);
    }
  }, [isError, adminMe, setAdmin, setLocation]);

  const logoutMutation = useAdminLogout();

  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSuccess: () => {
        setAdmin(null);
        setLocation("/admin/login");
      }
    });
  };

  const { data: dashboardData } = useAdminDashboard();
  const unreadMessages = dashboardData?.unreadMessages || 0;

  const navLinks = [
    { href: "/admin", label: "Aperçu", icon: LayoutDashboard },
    { href: "/admin/cours", label: "Cours", icon: BookOpen },
    { href: "/admin/inscriptions", label: "Inscriptions", icon: Users },
    { href: "/admin/boutique", label: "Boutique", icon: ShoppingBag },
    { href: "/admin/commandes", label: "Commandes", icon: ShoppingCart },
    { href: "/admin/messages", label: "Messages", icon: Mail, badge: unreadMessages },
    { href: "/admin/blogue", label: "Blogue", icon: FileText },
    { href: "/admin/parametres", label: "Paramètres", icon: Settings },
  ];

  if (!adminMe) {
    return <div className="min-h-screen bg-ink flex items-center justify-center text-ivory">Chargement...</div>;
  }

  return (
    <div className="flex min-h-screen bg-ivory-2">
      {/* Sidebar */}
      <aside className="fixed top-0 left-0 h-screen w-60 bg-ink text-ivory flex flex-col border-r border-line">
        <div className="p-6">
          <h1 className="font-serif text-lg tracking-wide text-ivory">
            Acton Vale <span className="text-brass">·</span> École de Piano
          </h1>
          <p className="text-xs font-mono text-brass-dark uppercase tracking-wider mt-1">Administration</p>
        </div>
        
        <nav className="flex-1 px-4 py-2 space-y-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location === link.href;
            
            return (
              <Link 
                key={link.href} 
                href={link.href}
                className={`flex items-center justify-between px-3 py-2.5 rounded transition-colors text-sm font-sans ${
                  isActive 
                    ? "bg-brass/10 border-l-2 border-brass text-brass" 
                    : "hover:bg-brass/10 hover:text-brass text-ivory/90"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </div>
                {link.badge !== undefined && link.badge > 0 && (
                  <span className="bg-brass text-ink text-[10px] font-mono font-bold px-2 py-0.5 rounded-full">
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 mt-auto border-t border-line">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2 w-full text-sm font-sans text-ivory/80 hover:text-burgundy transition-colors rounded hover:bg-burgundy/10"
            data-testid="logout-btn"
          >
            <LogOut className="w-4 h-4" />
            <span>Déconnexion</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-60 flex-1 p-8">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
