import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Newspaper, Globe, BarChart3, Eye, Star, MessageCircle, TrendingUp, Search, Megaphone } from "lucide-react";

const brandingServices = [
  {
    icon: Newspaper,
    title: "Media Coverage & PR",
    description: "Get featured in top publications and news outlets. We place your brand in front of the right audiences through strategic media coverage and press releases.",
  },
  {
    icon: Globe,
    title: "Site Traffic Management",
    description: "Drive targeted, high-quality traffic to your website using proven strategies. Increase your visitors, reduce bounce rates, and boost conversions.",
  },
  {
    icon: BarChart3,
    title: "Algorithm Optimization",
    description: "Stay ahead of platform algorithms with our expert optimization services. We help your content get prioritized and shown to more people organically.",
  },
  {
    icon: Eye,
    title: "Explore Page Visibility",
    description: "Land on Instagram's Explore page and similar discovery features across platforms. We optimize your content for maximum discoverability.",
  },
  {
    icon: Search,
    title: "Google Knowledge Panel",
    description: "Establish your brand's authority with a Google Knowledge Panel. We handle the entire process from entity creation to verification and management.",
  },
  {
    icon: Star,
    title: "Reviews & Reputation Management",
    description: "Build trust with authentic reviews on Google, Trustpilot, and other platforms. We help you manage and improve your online reputation.",
  },
  {
    icon: TrendingUp,
    title: "Social Media Rank Improvement",
    description: "Climb the ranks on every platform. Our strategies improve your visibility scores, engagement rates, and overall social media authority.",
  },
  {
    icon: MessageCircle,
    title: "Instagram DM Promotion",
    description: "Reach potential customers directly through strategic Instagram DM campaigns. Personalized outreach that converts followers into buyers.",
  },
  {
    icon: Megaphone,
    title: "Influencer Collaborations",
    description: "Connect with the right influencers in your niche. We manage collaborations that amplify your brand message and reach new audiences.",
  },
];

const Branding = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageHeader
        title="Branding"
        highlight="Services"
        description="Build a powerful, recognizable brand that dominates your niche. From media coverage to algorithm mastery — we make your brand unforgettable."
        breadcrumb="Branding"
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {brandingServices.map((s) => (
              <div
                key={s.title}
                className="border-gradient rounded-xl p-6 bg-card hover:scale-[1.02] transition-transform group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-5">
                  <s.icon size={24} className="text-primary-foreground" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-3">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">{s.description}</p>
                <Button asChild variant="outline" size="sm" className="border-border hover:bg-primary/10 hover:text-primary">
                  <Link to="/contact">Enquire Now</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Branding;
