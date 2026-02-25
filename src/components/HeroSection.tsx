import { ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center py-20">
        <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-4 py-1.5 mb-8">
          <Zap size={14} className="text-primary" />
          <span className="text-sm text-primary font-medium">
            Trusted by 10,000+ Creators & Brands
          </span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-6 max-w-5xl mx-auto">
          Elevate Your Brand With{" "}
          <span className="text-gradient">Digital Excellence</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
          Social media growth, stunning websites, powerful branding, and creative design — all under one roof. We deliver results that matter.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            asChild
            size="lg"
            className="bg-gradient-primary glow-blue border-0 text-lg px-8 py-6 font-semibold"
          >
            <Link to="/contact">
              Book a Consultation <ArrowRight className="ml-2" size={20} />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="text-lg px-8 py-6 border-border hover:bg-secondary"
          >
            <Link to="/social-media">Explore Services</Link>
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {[
            { value: "10M+", label: "Followers Delivered" },
            { value: "50K+", label: "Happy Clients" },
            { value: "99%", label: "Satisfaction Rate" },
            { value: "24/7", label: "Support Available" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl md:text-3xl font-display font-bold text-gradient">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
