import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import { Calendar, ArrowRight } from "lucide-react";

const posts = [
  {
    title: "Mastering Social Media: Tips and Tricks for 2026",
    excerpt: "Learn the latest strategies to grow your social media presence organically and build a loyal audience that actually engages with your content.",
    date: "Feb 20, 2026",
    category: "Social Media",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=400&fit=crop",
    readTime: "5 min read",
  },
  {
    title: "Why Every Brand Needs a Professional Website in 2026",
    excerpt: "Discover how a well-designed website can dramatically increase your credibility and convert casual visitors into paying customers.",
    date: "Feb 15, 2026",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    readTime: "4 min read",
  },
  {
    title: "The Power of Branding in the Digital Age",
    excerpt: "Strong branding is more than just a logo. Learn how to build a cohesive brand identity that resonates deeply with your target audience.",
    date: "Feb 10, 2026",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1553835973-dec43bfddbeb?w=600&h=400&fit=crop",
    readTime: "6 min read",
  },
  {
    title: "How to Go Viral on TikTok: A Complete Guide",
    excerpt: "From content strategy to optimal posting times — everything you need to know about creating TikTok content that reaches millions.",
    date: "Feb 5, 2026",
    category: "Social Media",
    image: "https://images.unsplash.com/photo-1596558450268-9c27524ba856?w=600&h=400&fit=crop",
    readTime: "7 min read",
  },
  {
    title: "E-Commerce Website Design: Best Practices",
    excerpt: "Build an online store that converts. We break down the essential design elements every successful e-commerce site needs.",
    date: "Jan 28, 2026",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    readTime: "5 min read",
  },
  {
    title: "Instagram Algorithm Decoded: What Works in 2026",
    excerpt: "The Instagram algorithm is constantly changing. Here's what actually works right now to grow your reach and engagement.",
    date: "Jan 22, 2026",
    category: "Social Media",
    image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=600&h=400&fit=crop",
    readTime: "6 min read",
  },
];

const Blog = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageHeader
        title="Our"
        highlight="Blog"
        description="Insights, tips, and strategies to help you dominate the digital landscape."
        breadcrumb="Blog"
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {posts.map((post) => (
              <article key={post.title} className="border-gradient rounded-xl bg-card overflow-hidden hover:scale-[1.02] transition-transform group cursor-pointer">
                <div className="aspect-video overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-medium text-primary bg-primary/10 rounded-full px-2.5 py-0.5">{post.category}</span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Calendar size={12} /> {post.date}
                    </span>
                    <span className="text-xs text-muted-foreground">{post.readTime}</span>
                  </div>
                  <h2 className="font-display font-semibold mb-2 leading-snug">{post.title}</h2>
                  <p className="text-muted-foreground text-sm mb-4">{post.excerpt}</p>
                  <span className="text-primary text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read More <ArrowRight size={14} />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
