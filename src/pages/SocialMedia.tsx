import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Instagram, Youtube, Facebook, Music, Linkedin } from "lucide-react";

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.1a8.16 8.16 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.47z" />
  </svg>
);

const platforms = [
  {
    icon: Instagram,
    name: "Instagram",
    description: "Boost your Instagram presence with real followers, likes, views, story views, and verified comments. We help creators and brands build authentic engagement.",
    services: ["Real Followers", "Genuine Likes", "Video & Reel Views", "Story Views", "Verified Comments", "IGTV Views"],
    color: "from-pink-500 to-purple-600",
  },
  {
    icon: Youtube,
    name: "YouTube",
    description: "Grow your YouTube channel with real subscribers, high-retention views, and engagement that helps your content rank higher in search results.",
    services: ["Subscribers", "High-Retention Views", "Watch Hours", "Likes", "Comments", "Shares"],
    color: "from-red-500 to-red-700",
  },
  {
    name: "TikTok",
    customIcon: true,
    description: "Go viral on TikTok with real followers, likes, and views. We help your content reach the For You page and gain massive organic exposure.",
    services: ["Followers", "Likes", "Views", "Shares", "Comments", "Live Views"],
    color: "from-cyan-400 to-pink-500",
  },
  {
    icon: Linkedin,
    name: "LinkedIn",
    description: "Strengthen your professional presence with LinkedIn followers, connections, and engagement that boosts your authority in your industry.",
    services: ["Followers", "Connections", "Post Likes", "Comments", "Company Page Followers", "Article Views"],
    color: "from-blue-600 to-blue-800",
  },
  {
    icon: Facebook,
    name: "Facebook",
    description: "Increase your Facebook page presence with genuine likes, followers, and engagement. Perfect for businesses and public figures.",
    services: ["Page Likes", "Followers", "Post Likes", "Video Views", "Group Members", "Event Attendees"],
    color: "from-blue-500 to-blue-700",
  },
  {
    icon: Music,
    name: "Spotify",
    description: "Get discovered on Spotify with real plays, followers, and playlist placements. We help artists build their streaming presence organically.",
    services: ["Plays", "Followers", "Monthly Listeners", "Playlist Placement", "Saves", "Pre-Saves"],
    color: "from-green-500 to-green-700",
  },
  {
    name: "Twitter / X",
    description: "Amplify your voice on X (Twitter) with real followers, retweets, and likes. Build authority and grow your reach on the platform.",
    services: ["Followers", "Likes", "Retweets", "Views", "Poll Votes", "Bookmarks"],
    color: "from-gray-600 to-gray-800",
  },
  {
    name: "Pinterest",
    description: "Drive traffic from Pinterest with followers, repins, and board engagement. Ideal for e-commerce brands and content creators.",
    services: ["Followers", "Repins", "Board Followers", "Pin Likes", "Website Clicks", "Saves"],
    color: "from-red-600 to-red-800",
  },
  {
    name: "SoundCloud",
    description: "Build your music career on SoundCloud with plays, followers, and engagement. We help independent artists get heard.",
    services: ["Plays", "Followers", "Likes", "Reposts", "Comments", "Downloads"],
    color: "from-orange-500 to-orange-700",
  },
  {
    name: "Threads",
    description: "Get ahead on Threads with followers and engagement. Be an early mover on Meta's newest platform.",
    services: ["Followers", "Likes", "Reposts", "Comments"],
    color: "from-purple-500 to-purple-700",
  },
  {
    name: "Snapchat",
    description: "Grow your Snapchat audience with subscribers, story views, and engagement. Perfect for reaching younger demographics.",
    services: ["Subscribers", "Story Views", "Spotlight Views", "Friends"],
    color: "from-yellow-400 to-yellow-600",
  },
];

const SocialMedia = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageHeader
        title="Social Media"
        highlight="Growth Services"
        description="Comprehensive growth solutions across every major social media platform. Real engagement, fast delivery, guaranteed results."
        breadcrumb="Social Media"
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="space-y-12 max-w-6xl mx-auto">
            {platforms.map((p, idx) => (
              <div
                key={p.name}
                className={`border-gradient rounded-2xl bg-card p-8 md:p-10 flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 items-center`}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center`}>
                      {p.customIcon ? (
                        <TikTokIcon />
                      ) : p.icon ? (
                        <p.icon size={24} className="text-primary-foreground" />
                      ) : (
                        <span className="text-primary-foreground font-bold text-sm">{p.name.charAt(0)}</span>
                      )}
                    </div>
                    <h2 className="font-display text-2xl font-bold">{p.name}</h2>
                  </div>
                  <p className="text-muted-foreground mb-5 leading-relaxed">{p.description}</p>
                  <Button asChild className="bg-gradient-primary glow-blue border-0">
                    <Link to="/contact">Get Started</Link>
                  </Button>
                </div>
                <div className="flex-1 w-full">
                  <div className="grid grid-cols-2 gap-3">
                    {p.services.map((s) => (
                      <div key={s} className="flex items-center gap-2 text-sm text-secondary-foreground bg-secondary rounded-lg px-4 py-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        {s}
                      </div>
                    ))}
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

export default SocialMedia;
