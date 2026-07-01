import { useState } from "react";
import { 
  useAdminListPosts, 
  useAdminCreatePost, 
  useAdminUpdatePost, 
  useAdminDeletePost,
  getAdminListPostsQueryKey
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { AdminPost } from "@workspace/api-client-react";

export default function BlogueAdmin() {
  const { data: posts, isLoading } = useAdminListPosts();
  const [editingPost, setEditingPost] = useState<AdminPost | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const queryClient = useQueryClient();
  const deleteMutation = useAdminDeletePost();

  const handleDelete = (id: number) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cet article ?")) {
      deleteMutation.mutate({ id }, {
        onSuccess: () => queryClient.invalidateQueries({ queryKey: getAdminListPostsQueryKey() })
      });
    }
  };

  if (isLoading) {
    return <div className="p-8 font-sans text-text-dark">Chargement...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-serif text-text-dark">Blogue</h2>
        <button 
          onClick={() => setIsAdding(true)}
          className="btn-primary text-sm"
        >
          Nouvel article
        </button>
      </div>

      <div className="bg-white border border-line/20 rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-sm">
            <thead className="bg-ink text-ivory">
              <tr>
                <th className="px-6 py-4 font-medium">Titre</th>
                <th className="px-6 py-4 font-medium">Catégorie</th>
                <th className="px-6 py-4 font-medium">Statut</th>
                <th className="px-6 py-4 font-medium">Date publication</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/10">
              {posts?.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-text-dark/50">Aucun article</td>
                </tr>
              ) : (
                posts?.map((post) => (
                  <tr key={post.id} className="hover:bg-ivory/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-text-dark max-w-[300px] truncate" title={post.title}>
                      {post.title}
                    </td>
                    <td className="px-6 py-4 text-text-dark">{post.category}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-2 py-1 text-xs font-mono rounded uppercase ${
                        post.status === "publie" ? "bg-green-100 text-green-800" : "bg-gray-200 text-gray-800"
                      }`}>
                        {post.status === "publie" ? "PUBLIÉ" : "BROUILLON"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-text-dark">{new Date(post.publishedAt).toLocaleDateString('fr-CA')}</td>
                    <td className="px-6 py-4 text-right space-x-3">
                      <button 
                        onClick={() => setEditingPost(post)}
                        className="text-brass-dark hover:text-brass font-medium transition-colors"
                      >
                        Modifier
                      </button>
                      <button 
                        onClick={() => handleDelete(post.id)}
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

      {(isAdding || editingPost) && (
        <PostFormModal 
          post={editingPost} 
          onClose={() => { setIsAdding(false); setEditingPost(null); }} 
        />
      )}
    </div>
  );
}

function PostFormModal({ post, onClose }: { post: AdminPost | null, onClose: () => void }) {
  const queryClient = useQueryClient();
  const createMutation = useAdminCreatePost();
  const updateMutation = useAdminUpdatePost();
  
  const [formData, setFormData] = useState({
    title: post?.title || "",
    category: post?.category || "Conseils d'apprentissage",
    excerpt: post?.excerpt || "",
    content: post?.content || "",
    publishedAt: post?.publishedAt 
      ? new Date(post.publishedAt).toISOString().slice(0, 16) 
      : new Date().toISOString().slice(0, 16),
    imageGlyph: post?.imageGlyph || "",
    status: post?.status || "brouillon"
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dataToSubmit = { ...formData };
    
    if (post) {
      updateMutation.mutate(
        { id: post.id, data: dataToSubmit },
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
    queryClient.invalidateQueries({ queryKey: getAdminListPostsQueryKey() });
    onClose();
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="fixed inset-0 bg-ink/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[95vh] flex flex-col">
        <div className="p-6 border-b border-line/10 flex justify-between items-center shrink-0">
          <h3 className="text-xl font-serif text-text-dark">
            {post ? "Modifier l'article" : "Nouvel article"}
          </h3>
          <button onClick={onClose} className="text-text-dark/50 hover:text-text-dark">Fermer</button>
        </div>
        
        <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden">
          <div className="p-6 overflow-y-auto space-y-6 flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2 md:col-span-2">
                <label className="block text-sm font-sans text-text-dark font-medium">Titre</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-ivory-2 border border-line/20 rounded px-3 py-2 text-text-dark font-sans"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-sans text-text-dark font-medium">Catégorie</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full bg-ivory-2 border border-line/20 rounded px-3 py-2 text-text-dark font-sans"
                >
                  <option value="Conseils d'apprentissage">Conseils d'apprentissage</option>
                  <option value="Actualités de l'école">Actualités de l'école</option>
                  <option value="Vie d'élève">Vie d'élève</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-sans text-text-dark font-medium">Date de publication</label>
                <input
                  type="datetime-local"
                  value={formData.publishedAt}
                  onChange={(e) => setFormData({ ...formData, publishedAt: e.target.value })}
                  className="w-full bg-ivory-2 border border-line/20 rounded px-3 py-2 text-text-dark font-sans"
                  required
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
              <label className="block text-sm font-sans text-text-dark font-medium">Extrait (max 150 caractères)</label>
              <textarea
                value={formData.excerpt}
                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                className="w-full bg-ivory-2 border border-line/20 rounded px-3 py-2 text-text-dark font-sans"
                rows={2}
                maxLength={150}
                required
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <label className="block text-sm font-sans text-text-dark font-medium">Contenu</label>
                <span className="text-xs text-text-dark/50">Le HTML de base est supporté (p, br, h2, h3, ul, li)</span>
              </div>
              <textarea
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="w-full bg-ivory-2 border border-line/20 rounded px-3 py-2 text-text-dark font-sans min-h-[300px]"
                required
              />
            </div>
          </div>

          <div className="p-6 border-t border-line/10 shrink-0 bg-ivory-2/30 flex justify-end gap-3 rounded-b-lg">
            <button 
              type="button" 
              onClick={onClose}
              className="px-4 py-2 font-sans text-sm text-text-dark hover:bg-line/10 rounded transition-colors"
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
