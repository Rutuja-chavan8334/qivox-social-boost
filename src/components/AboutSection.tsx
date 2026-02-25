import { Shield, Zap, Clock, HeadphonesIcon, TrendingUp } from "lucide-react";

const features = [
  {
    icon: TrendingUp,
    title: "Real Growth",
    description: "We help influencers, brands, and businesses grow with real, high-quality engagement.",
  },
  {
    icon: Zap,
    title: "Fast Delivery",
    description: "Orders start processing within minutes and are completed swiftly.",
  },
  {
    icon: Shield,
    title: "Secure Payments",
    description: "All transactions are encrypted and processed through trusted payment gateways.",
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Support",
    description: "Our dedicated team is always available to help you with any questions.",
  },
  {
    icon: Clock,
    title: "Safe & Reliable",
    description: "We use organic methods that keep your accounts safe and compliant.",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Why Choose <span className="text-gradient">Qivoxmedia</span>?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            We're the trusted partner for creators and brands looking to
            dominate social media with authentic, results-driven growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {features.map((f) => (
            <div
              key={f.title}
              className="border-gradient rounded-xl p-6 bg-card hover:bg-secondary/50 transition-colors group"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:glow-blue transition-shadow">
                <f.icon className="text-primary" size={24} />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
