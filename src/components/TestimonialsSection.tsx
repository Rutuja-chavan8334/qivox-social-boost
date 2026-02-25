import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah M.",
    role: "Fashion Influencer",
    text: "Qivoxmedia helped me go from 5K to 50K followers in just two months. The engagement is real and my brand deals have tripled!",
    rating: 5,
  },
  {
    name: "James T.",
    role: "YouTube Creator",
    text: "I was skeptical at first, but the results speak for themselves. My videos are getting way more traction and my subscriber count is growing fast.",
    rating: 5,
  },
  {
    name: "Priya K.",
    role: "Music Artist",
    text: "The Spotify growth service is incredible. My monthly listeners went from 200 to 15,000 and I got added to editorial playlists!",
    rating: 5,
  },
  {
    name: "David R.",
    role: "E-commerce Brand",
    text: "We used the Premium plan for our product launch and the social proof made a huge difference. Sales increased by 40% in the first month.",
    rating: 5,
  },
  {
    name: "Aisha L.",
    role: "TikTok Creator",
    text: "Fast delivery, real followers, and amazing support. Qivoxmedia is my go-to for all my social media growth needs.",
    rating: 5,
  },
  {
    name: "Marco V.",
    role: "Digital Agency Owner",
    text: "We use Qivoxmedia for all our clients' social media campaigns. The results are consistent and the custom packages are very flexible.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            What Our <span className="text-gradient">Clients Say</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Join thousands of satisfied customers who have grown with us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="border-gradient rounded-xl p-6 bg-card"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <p className="text-secondary-foreground text-sm mb-4 leading-relaxed">
                "{t.text}"
              </p>
              <div>
                <div className="font-semibold text-sm">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
