import { Layout } from "@/components/Layout";
import { Link } from "wouter";
import { useListPosts } from "@workspace/api-client-react";
import { useState } from "react";
import { Music, BookOpen, Mic, Star } from "lucide-react";

export default function Blogue() {
  const [category, setCategory] = useState<string | undefined>(undefined);
  const { data: posts, isLoading } = useListPosts(category ? { category } : undefined);

  const categories = ["Tous", "Pédagogie", "Tutoriels", "Actualités"];

  const getGlyph = (glyph?: string | null) => {
    switch(glyph) {
      case "music": return <Music className="w-5 h-5" />;
      case "book": return <BookOpen className="w-5 h-5" />;
      case "mic": return <Mic className="w-5 h-5" />;
      default: return <Star className="w-5 h-5" />;
    }
  };

  return (
    <Layout>
      <div className="bg-ink py-16 border-b border-line">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-12">
            <div className="eyebrow mb-4">Journal Musical</div>
            <h1 className="text-4xl md:text-5xl font-serif text-ivory mb-6">Le Blogue</h1>
            <p className="text-ivory/80 text-lg max-w-2xl mx-auto">
              Réflexions sur l'apprentissage, conseils techniques et actualités de l'école.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat === "Tous" ? undefined : cat)}
                className={`px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-colors ${
                  (cat === "Tous" && !category) || cat === category
                    ? "bg-brass text-ink"
                    : "bg-ink-2 text-ivory/70 hover:bg-ink-2/80 hover:text-ivory border border-line"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-pulse">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="dark-card h-64 bg-ink-2"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {posts?.map((post) => (
                <Link key={post.id} href={`/blogue/${post.slug}`}>
                  <div className="dark-card p-8 h-full flex flex-col hover:border-brass/50 transition-colors cursor-pointer group">
                    <div className="flex justify-between items-start mb-6">
                      <div className="text-brass bg-brass/10 p-3 rounded-full">
                        {getGlyph(post.imageGlyph)}
                      </div>
                      <div className="text-right">
                        <div className="eyebrow mb-1">{post.category}</div>
                        <div className="text-ivory/50 text-xs font-sans">
                          {new Date(post.publishedAt).toLocaleDateString('fr-CA', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </div>
                      </div>
                    </div>
                    
                    <h2 className="text-2xl font-serif text-ivory mb-3 group-hover:text-brass transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-ivory/70 text-sm leading-relaxed mb-6 flex-grow">
                      {post.excerpt}
                    </p>
                    
                    <div className="font-mono text-xs text-brass-dark uppercase tracking-widest flex items-center gap-2 mt-auto">
                      Lire l'article <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
          
          {posts?.length === 0 && (
            <div className="text-center py-12 text-ivory/60">
              Aucun article trouvé pour cette catégorie.
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}