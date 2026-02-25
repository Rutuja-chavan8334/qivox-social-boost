import { Target, TrendingUp, Shield, Headphones, Clock, Award } from "lucide-react";

const benefits = [
  { icon: Target, title: "Precision Targeting", description: "We reach the right audience for your niche, ensuring every follower counts toward your growth." },
  { icon: TrendingUp, title: "Measurable Results", description: "Track your progress with transparent analytics and see real impact from day one." },
  { icon: Shield, title: "Account Safety", description: "Our organic methods comply with platform guidelines — your accounts stay safe, always." },
  { icon: Headphones, title: "Dedicated Support", description: "Round-the-clock assistance from our expert team via WhatsApp, email, or live chat." },
  { icon: Clock, title: "Rapid Delivery", description: "Orders start processing within minutes and are fulfilled ahead of schedule." },
  { icon: Award, title: "Quality Guarantee", description: "We stand behind every service with a satisfaction guarantee and full refund policy." },
];

const BenefitsSection = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Your Benefits, <span className="text-gradient">Our Priority</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            We're committed to delivering results with accuracy and care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="border-gradient rounded-xl p-6 bg-card hover:bg-secondary/50 transition-colors group"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:glow-blue transition-shadow">
                <b.icon className="text-primary" size={24} />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2">{b.title}</h3>
              <p className="text-muted-foreground text-sm">{b.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
