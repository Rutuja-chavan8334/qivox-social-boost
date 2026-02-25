import { Globe, Share2, Palette, Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const services = [
  {
    icon: Share2,
    title: "Social Media Mastery",
    description: "Grow your presence across Instagram, YouTube, TikTok, Spotify, and every major platform with real, high-quality engagement.",
    link: "/social-media",
  },
  {
    icon: Globe,
    title: "Web Development",
    description: "From static landing pages to dynamic e-commerce stores — we build fast, beautiful, SEO-optimized websites.",
    link: "/web-development",
  },
  {
    icon: Megaphone,
    title: "Brand Evolution",
    description: "Strategic branding services including media coverage, algorithm optimization, and explore page visibility.",
    link: "/branding",
  },
  {
    icon: Palette,
    title: "Creative Solutions",
    description: "Scroll-stopping content creation, logo design, reel covers, GIFs, and professional photo enhancements.",
    link: "/designing",
  },
];

const ServiceOverview = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Delivering Results With <span className="text-gradient">Accuracy</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Comprehensive digital solutions tailored to elevate your brand.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {services.map((s) => (
            <div
              key={s.title}
              className="border-gradient rounded-xl p-8 bg-card hover:scale-[1.02] transition-transform group"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-5">
                <s.icon size={28} className="text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-3">{s.title}</h3>
              <p className="text-muted-foreground text-sm mb-5 leading-relaxed">{s.description}</p>
              <Button asChild variant="outline" className="border-border hover:bg-primary/10 hover:text-primary">
                <Link to={s.link}>Learn More</Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceOverview;
