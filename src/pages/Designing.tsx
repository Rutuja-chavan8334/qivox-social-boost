import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { PenTool, Film, Palette, Sparkles, Image } from "lucide-react";

const designServices = [
  {
    icon: PenTool,
    title: "Post Content Creation",
    description: "Scroll-stopping social media posts designed to engage your audience. We create visually stunning graphics, carousels, and infographics tailored to your brand identity.",
    features: ["Custom graphics & illustrations", "Carousel designs", "Infographic creation", "Brand-consistent styling", "Platform-optimized sizing", "Unlimited revisions"],
  },
  {
    icon: Film,
    title: "Reel Covers & Video Thumbnails",
    description: "First impressions matter. We design eye-catching reel covers and video thumbnails that boost click-through rates and make your content stand out in the feed.",
    features: ["Instagram Reel covers", "YouTube thumbnails", "TikTok cover images", "A/B testing designs", "Brand watermarks", "Template packs"],
  },
  {
    icon: Palette,
    title: "Logo Design",
    description: "A memorable logo is the cornerstone of your brand. We create unique, versatile logos that work across all platforms and print materials.",
    features: ["Custom logo concepts", "Multiple revisions", "Full brand color palette", "Vector source files", "Social media kit", "Brand guidelines document"],
  },
  {
    icon: Sparkles,
    title: "GIF & Animation Creation",
    description: "Bring your brand to life with custom GIFs and animations. Perfect for social media engagement, email marketing, and website interactions.",
    features: ["Custom animated GIFs", "Logo animations", "Social stickers", "Loading animations", "Banner animations", "Story animations"],
  },
  {
    icon: Image,
    title: "Photo Enhancement",
    description: "Transform ordinary photos into professional-grade visuals. Our editing services include color correction, retouching, background removal, and creative compositing.",
    features: ["Professional retouching", "Color correction & grading", "Background removal", "Creative compositing", "Batch processing", "Product photography editing"],
  },
];

const Designing = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageHeader
        title="Creative"
        highlight="Services"
        description="From stunning social media content to professional branding materials — our creative team brings your vision to life."
        breadcrumb="Creative Services"
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="space-y-10 max-w-5xl mx-auto">
            {designServices.map((s, idx) => (
              <div key={s.title} className="border-gradient rounded-2xl bg-card p-8 md:p-10">
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
                        <s.icon size={24} className="text-primary-foreground" />
                      </div>
                      <h2 className="font-display text-2xl font-bold">{s.title}</h2>
                    </div>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{s.description}</p>
                    <Button asChild className="bg-gradient-primary glow-blue border-0">
                      <Link to="/contact">Get Started</Link>
                    </Button>
                  </div>
                  <div className="flex-1">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {s.features.map((f) => (
                        <div key={f} className="flex items-center gap-2 text-sm text-secondary-foreground bg-secondary rounded-lg px-4 py-3">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                          {f}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Designing;
