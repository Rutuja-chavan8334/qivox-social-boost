import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Is it safe to use your services?",
    a: "Absolutely. We use organic, platform-compliant methods to deliver growth. Your account safety is our top priority and we've never had an account penalized.",
  },
  {
    q: "How fast is delivery?",
    a: "Most orders begin processing within 5–30 minutes. Depending on the package, full delivery takes anywhere from a few hours to 3 days. Premium plans include instant delivery.",
  },
  {
    q: "Do you provide real engagement?",
    a: "Yes! We deliver real followers and engagement from genuine accounts. We never use bots or fake profiles that could harm your reputation.",
  },
  {
    q: "What is your refund policy?",
    a: "We offer a full refund if we fail to deliver your order within the promised timeframe. If you're unsatisfied for any reason, our support team will work with you to resolve it.",
  },
  {
    q: "Can I choose which platform to grow?",
    a: "Of course! We support Instagram, YouTube, TikTok, Spotify, and more. You can also create custom multi-platform packages to suit your needs.",
  },
  {
    q: "Do I need to share my password?",
    a: "Never. We only need your public username or profile URL. We will never ask for your password or sensitive login credentials.",
  },
];

const FaqSection = () => {
  return (
    <section id="faq" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Got questions? We've got answers.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="border-gradient rounded-xl bg-card px-6 border-none"
              >
                <AccordionTrigger className="text-left font-display font-semibold hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
