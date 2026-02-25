import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Monitor, Code, ShoppingCart, Smartphone, Search, Zap, Shield, Layers } from "lucide-react";

const webServices = [
  {
    icon: Monitor,
    title: "Static Websites",
    description: "Fast-loading, secure, and beautifully designed static websites perfect for portfolios, landing pages, and small businesses. Built with modern technologies for optimal performance.",
    features: ["Lightning-fast load times", "Mobile-responsive design", "SEO-optimized structure", "Contact forms & integrations", "Multimedia support", "SSL security included"],
  },
  {
    icon: Code,
    title: "Dynamic Websites",
    description: "Full-featured dynamic websites with content management, user authentication, and database integration. Perfect for businesses that need regular content updates.",
    features: ["Content management system", "User authentication", "Database integration", "Admin dashboard", "API integrations", "Real-time updates"],
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Websites",
    description: "Complete online stores with product catalogs, shopping carts, secure payment processing, and inventory management. Everything you need to sell online.",
    features: ["Product catalog management", "Secure payment gateway", "Inventory tracking", "Order management", "Customer accounts", "Analytics dashboard"],
  },
];

const whyChoose = [
  { icon: Smartphone, title: "Mobile-First Design", description: "Every website is built mobile-first, ensuring a flawless experience across all devices." },
  { icon: Search, title: "SEO Best Practices", description: "Built-in SEO optimization to help your site rank higher in search engine results." },
  { icon: Zap, title: "Blazing Performance", description: "Optimized for speed with modern build tools, CDN delivery, and lazy loading." },
  { icon: Shield, title: "Security First", description: "SSL certificates, secure hosting, and regular security updates to protect your site." },
  { icon: Layers, title: "Scalable Architecture", description: "Built to grow with your business — from startup landing page to enterprise platform." },
  { icon: Code, title: "Clean Code", description: "Maintainable, well-documented code that makes future updates and modifications easy." },
];

const WebDevelopment = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageHeader
        title="Web"
        highlight="Development"
        description="From simple landing pages to complex e-commerce platforms — we build fast, beautiful, and scalable websites."
        breadcrumb="Web Development"
      />

      {/* Service Types */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="space-y-10 max-w-5xl mx-auto">
            {webServices.map((s) => (
              <div key={s.title} className="border-gradient rounded-2xl bg-card p-8 md:p-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
                    <s.icon size={24} className="text-primary-foreground" />
                  </div>
                  <h2 className="font-display text-2xl font-bold">{s.title}</h2>
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed max-w-3xl">{s.description}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                  {s.features.map((f) => (
                    <div key={f} className="flex items-center gap-2 text-sm text-secondary-foreground bg-secondary rounded-lg px-4 py-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {f}
                    </div>
                  ))}
                </div>
                <Button asChild className="bg-gradient-primary glow-blue border-0">
                  <Link to="/contact">Get a Quote</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-12 text-center">
            Why Choose <span className="text-gradient">QivoxMedia</span> for Web Development?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {whyChoose.map((item) => (
              <div key={item.title} className="border-gradient rounded-xl p-6 bg-card group hover:bg-secondary/50 transition-colors">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:glow-blue transition-shadow">
                  <item.icon className="text-primary" size={24} />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default WebDevelopment;
