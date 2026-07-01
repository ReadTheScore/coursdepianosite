import { Layout } from "@/components/Layout";
import { Link, useRoute } from "wouter";
import { useGetPost, getGetPostQueryKey } from "@workspace/api-client-react";

export default function Article() {
  const [, params] = useRoute("/blogue/:slug");
  const slug = params?.slug || "";
  
  const { data: post, isLoading } = useGetPost(slug, { 
    query: { 
      enabled: !!slug, 
      queryKey: getGetPostQueryKey(slug) 
    } 
  });

  return (
    <Layout>
      <div className="bg-ink py-12 border-b border-line">
        <div className="container mx-auto px-4 max-w-3xl">
          <Link href="/blogue" className="inline-flex items-center gap-2 text-ivory/60 hover:text-brass font-mono text-xs uppercase tracking-wider mb-10 transition-colors">
            &larr; Retour au blogue
          </Link>
          
          {isLoading ? (
            <div className="animate-pulse space-y-6">
              <div className="h-4 w-24 bg-ink-2 rounded"></div>
              <div className="h-12 w-3/4 bg-ink-2 rounded"></div>
              <div className="h-4 w-32 bg-ink-2 rounded"></div>
            </div>
          ) : post ? (
            <>
              <div className="eyebrow mb-4">{post.category}</div>
              <h1 className="text-4xl md:text-5xl font-serif text-ivory mb-6 leading-tight">
                {post.title}
              </h1>
              <div className="text-ivory/50 font-sans text-sm mb-8">
                Publié le {new Date(post.publishedAt).toLocaleDateString('fr-CA', { year: 'numeric', month: 'long', day: 'numeric' })}
              </div>
            </>
          ) : (
            <h1 className="text-3xl font-serif text-ivory">Article introuvable</h1>
          )}
        </div>
      </div>

      <div className="bg-ivory-2 py-16 text-text-dark font-sans">
        <div className="container mx-auto px-4 max-w-3xl">
          {isLoading ? (
            <div className="animate-pulse space-y-4">
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
              <div className="h-4 bg-gray-200 rounded w-full mt-8"></div>
              <div className="h-4 bg-gray-200 rounded w-4/5"></div>
            </div>
          ) : post ? (
            <div className="prose prose-lg max-w-none prose-p:text-text-dark/80 prose-headings:font-serif prose-headings:font-normal prose-a:text-brass">
              {post.content.split('\n').map((paragraph, index) => (
                paragraph.trim() ? <p key={index} className="mb-6 leading-relaxed">{paragraph}</p> : null
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </Layout>
  );
}