import { Instagram, Youtube, Music, Package } from "lucide-react";
import { Button } from "@/components/ui/button";

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.1a8.16 8.16 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.47z" />
  </svg>
);

const services = [
  {
    icon: Instagram,
    title: "Instagram Growth",
    items: ["Real Followers", "Genuine Likes", "Video Views", "Verified Comments"],
    color: "from-pink-500 to-purple-600",
  },
  {
    icon: Youtube,
    title: "YouTube Growth",
    items: ["Subscribers", "Video Views", "Watch Hours", "Likes & Comments"],
    color: "from-red-500 to-red-700",
  },
  {
    icon: TikTokIcon,
    title: "TikTok Growth",
    items: ["Followers", "Likes", "Views", "Shares"],
    color: "from-cyan-400 to-pink-500",
    isCustomIcon: true,
  },
  {
    icon: Music,
    title: "Spotify Growth",
    items: ["Plays", "Followers", "Monthly Listeners", "Playlist Placement"],
    color: "from-green-500 to-green-700",
  },
  {
    icon: Package,
    title: "Custom Packages",
    items: ["Multi-Platform Bundles", "Influencer Starter Kits", "Brand Growth Plans", "Enterprise Solutions"],
    color: "from-blue-500 to-purple-600",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Comprehensive growth solutions for every major social media platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((s) => (
            <div
              key={s.title}
              className="border-gradient rounded-xl p-6 bg-card hover:scale-[1.02] transition-transform"
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${s.color} flex items-center justify-center mb-4`}>
                {s.isCustomIcon ? (
                  <s.icon />
                ) : (
                  <s.icon size={24} className="text-primary-foreground" />
                )}
              </div>
              <h3 className="font-display text-xl font-semibold mb-3">
                {s.title}
              </h3>
              <ul className="space-y-2 mb-6">
                {s.items.map((item) => (
                  <li
                    key={item}
                    className="text-muted-foreground text-sm flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button
                asChild
                variant="outline"
                className="w-full border-border hover:bg-primary/10 hover:text-primary"
              >
                <a href="#pricing">View Plans</a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
