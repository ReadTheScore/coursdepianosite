import { useAdminDashboard } from "@workspace/api-client-react";

export default function Dashboard() {
  const { data: stats, isLoading } = useAdminDashboard();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-serif text-text-dark">Aperçu</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white border border-line/20 rounded-lg p-6 shadow-sm h-32 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-serif text-text-dark mb-6">Aperçu de l'école</h2>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Nouveaux messages" 
          value={stats?.unreadMessages || 0} 
        />
        <StatCard 
          title="Inscriptions en attente" 
          value={stats?.pendingRegistrations || 0} 
        />
        <StatCard 
          title="Total commandes" 
          value={stats?.totalOrders || 0} 
        />
        <StatCard 
          title="Articles publiés" 
          value={stats?.publishedPosts || 0} 
        />
      </div>

      {/* Recent Activity */}
      <div className="bg-white border border-line/20 rounded-lg shadow-sm overflow-hidden">
        <div className="p-6 border-b border-line/10">
          <h3 className="text-xl font-serif text-text-dark">Activité récente</h3>
        </div>
        <div className="divide-y divide-line/10">
          {stats?.recentActivity?.length ? (
            stats.recentActivity.map((activity, idx) => (
              <div key={idx} className="p-4 flex items-center gap-4 hover:bg-ivory/50 transition-colors">
                <span className="text-xs font-mono px-2 py-1 bg-ink/5 text-text-dark rounded uppercase">
                  {activity.type}
                </span>
                <p className="font-sans text-sm text-text-dark flex-1">{activity.description}</p>
                <span className="text-xs font-mono text-text-dark/50">
                  {new Date(activity.createdAt).toLocaleDateString('fr-CA', { 
                    month: 'short', 
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
            ))
          ) : (
            <div className="p-8 text-center text-text-dark/50 font-sans text-sm">
              Aucune activité récente.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: number }) {
  return (
    <div className="bg-ink rounded-lg p-6 shadow-md border border-line">
      <h3 className="text-ivory/70 font-sans text-sm mb-2">{title}</h3>
      <p className="text-4xl font-mono text-brass">{value}</p>
    </div>
  );
}
