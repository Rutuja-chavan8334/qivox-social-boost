import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const posts = [
  {
    title: "Mastering Social Media: Tips and Tricks for 2026",
    excerpt: "Learn the latest strategies to grow your social media presence organically and build a loyal audience.",
    date: "Feb 20, 2026",
    category: "Social Media",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=400&fit=crop",
  },
  {
    title: "Why Every Brand Needs a Professional Website",
    excerpt: "Discover how a well-designed website can increase your credibility and convert visitors into customers.",
    date: "Feb 15, 2026",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
  },
  {
    title: "The Power of Branding in the Digital Age",
    excerpt: "Strong branding is more than a logo. Learn how to build a brand identity that resonates with your audience.",
    date: "Feb 10, 2026",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1553835973-dec43bfddbeb?w=600&h=400&fit=crop",
  },
];

const BlogPreview = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Latest From Our <span className="text-gradient">Blog</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Insights, tips, and strategies to help you grow in the digital world.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {posts.map((post) => (
            <div key={post.title} className="border-gradient rounded-xl bg-card overflow-hidden hover:scale-[1.02] transition-transform group">
              <div className="aspect-video overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-medium text-primary bg-primary/10 rounded-full px-2.5 py-0.5">{post.category}</span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Calendar size={12} /> {post.date}
                  </span>
                </div>
                <h3 className="font-display font-semibold mb-2 leading-snug">{post.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{post.excerpt}</p>
                <Link to="/blog" className="text-primary text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">
                  Read More <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild variant="outline" className="border-border hover:bg-primary/10 hover:text-primary">
            <Link to="/blog">View All Posts <ArrowRight size={16} className="ml-2" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;
