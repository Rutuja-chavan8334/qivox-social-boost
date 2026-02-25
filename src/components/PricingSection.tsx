import { Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Basic",
    price: "$29",
    period: "/month",
    description: "Perfect for getting started",
    features: [
      "500 Instagram Followers",
      "200 Likes per Post",
      "1,000 Video Views",
      "Basic Support",
      "3-Day Delivery",
    ],
    popular: false,
  },
  {
    name: "Standard",
    price: "$79",
    period: "/month",
    description: "Most popular for creators",
    features: [
      "2,000 Instagram Followers",
      "500 Likes per Post",
      "5,000 Video Views",
      "YouTube + TikTok Add-ons",
      "Priority Support",
      "1-Day Delivery",
    ],
    popular: true,
  },
  {
    name: "Premium",
    price: "$199",
    period: "/month",
    description: "For brands & agencies",
    features: [
      "10,000 Instagram Followers",
      "2,000 Likes per Post",
      "25,000 Video Views",
      "All Platforms Included",
      "Dedicated Account Manager",
      "Instant Delivery",
      "Custom Strategy",
    ],
    popular: false,
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Simple, Transparent <span className="text-gradient">Pricing</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Choose the plan that fits your goals. Upgrade or cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto items-start">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-xl p-6 border transition-transform hover:scale-[1.02] ${
                plan.popular
                  ? "bg-gradient-primary border-0 glow-blue relative"
                  : "border-gradient bg-card"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-background text-primary text-xs font-semibold px-3 py-1 rounded-full border border-primary/30">
                  <Star size={12} /> Most Popular
                </div>
              )}
              <h3 className={`font-display text-xl font-semibold mb-1 ${plan.popular ? "text-primary-foreground" : ""}`}>
                {plan.name}
              </h3>
              <p className={`text-sm mb-4 ${plan.popular ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                {plan.description}
              </p>
              <div className="mb-6">
                <span className={`text-4xl font-display font-bold ${plan.popular ? "text-primary-foreground" : ""}`}>
                  {plan.price}
                </span>
                <span className={`text-sm ${plan.popular ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                  {plan.period}
                </span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className={`flex items-center gap-2 text-sm ${plan.popular ? "text-primary-foreground/90" : "text-muted-foreground"}`}>
                    <Check size={16} className={plan.popular ? "text-primary-foreground" : "text-primary"} />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                asChild
                className={`w-full font-semibold ${
                  plan.popular
                    ? "bg-background text-foreground hover:bg-secondary"
                    : "bg-gradient-primary glow-blue border-0"
                }`}
              >
                <a href="#contact">Get Started</a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
