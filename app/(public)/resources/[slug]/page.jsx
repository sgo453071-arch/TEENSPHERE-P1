import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, User, Calendar } from "lucide-react";
import { resources } from "@/lib/seed-data";
import AnimatedBackground from "@/components/layout/animated-background";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const resource = resources.find(r => r.slug === slug);
  if (!resource) return { title: "Not Found" };
  return { title: `${resource.title} | TeenSphere Resources` };
}

export default async function ResourceDetailPage({ params }) {
  const { slug } = await params;
  const resource = resources.find(r => r.slug === slug);

  if (!resource) {
    notFound();
  }

  // Very basic Markdown parser for the mock content
  const renderContent = (content) => {
    const lines = content.split('\n');
    return lines.map((line, i) => {
      if (line.startsWith('## ')) {
        return <h2 key={i} className="text-2xl font-bold mt-8 mb-4 text-foreground">{line.replace('## ', '')}</h2>;
      }
      if (line.startsWith('### ')) {
        return <h3 key={i} className="text-xl font-bold mt-6 mb-3 text-foreground">{line.replace('### ', '')}</h3>;
      }
      if (line.startsWith('- ')) {
        return <li key={i} className="ml-4 mb-2 text-muted-foreground">{line.replace('- ', '')}</li>;
      }
      if (line.trim() === '') {
        return <br key={i} />;
      }
      return <p key={i} className="mb-4 leading-relaxed text-muted-foreground text-lg">{line}</p>;
    });
  };

  return (
    <div className="w-full min-h-screen py-12 px-4 relative">
      <AnimatedBackground />
      
      {/* Reading Progress Bar (Visual Only for static page) */}
      <div className="fixed top-0 left-0 w-full h-1 bg-white/5 z-50">
        <div className="h-full bg-primary w-1/3 rounded-r-full shadow-[0_0_10px_rgba(var(--primary),0.5)]"></div>
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        
        {/* Back Link */}
        <Link href="/resources" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-8 bg-white/5 px-4 py-2 rounded-full border border-white/10 backdrop-blur-md">
          <ArrowLeft className="w-4 h-4" /> Back to Resources
        </Link>

        {/* Article Header */}
        <header className="mb-12">
          <div className="inline-flex px-3 py-1 rounded-md bg-accent/10 border border-accent/20 text-accent text-xs uppercase tracking-wider font-bold mb-6">
            {resource.category}
          </div>
          
          <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight text-balance">
            {resource.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm text-muted-foreground border-y border-white/10 py-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-foreground font-bold text-xs">
                {resource.author.charAt(0)}
              </div>
              <span className="font-medium text-foreground">{resource.author}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" /> {resource.readTime}
            </div>
            <div className="flex items-center gap-1.5 hidden sm:flex">
              <Calendar className="w-4 h-4" /> Published recently
            </div>
          </div>
        </header>

        {/* Article Content */}
        <article className="card-glass p-8 md:p-12 prose prose-invert max-w-none">
          {renderContent(resource.content)}
        </article>

        {/* CTA Footer */}
        <div className="mt-12 card-glass p-8 text-center bg-primary/5 border-primary/20">
          <h3 className="text-xl font-bold mb-2">Want to discuss this topic?</h3>
          <p className="text-muted-foreground text-sm mb-6 max-w-md mx-auto">
            Our community is here to listen and share their own experiences. 
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/login" className="btn-primary px-8 py-2.5">
              Join Community
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
