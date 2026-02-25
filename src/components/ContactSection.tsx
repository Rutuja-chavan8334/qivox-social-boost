import { useState } from "react";
import { Mail, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast({ title: "Please fill out all fields", variant: "destructive" });
      return;
    }
    toast({ title: "Message sent!", description: "We'll get back to you shortly." });
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Have questions or ready to grow? Reach out and we'll help you get started.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="border-gradient rounded-xl bg-card p-8 space-y-5"
          >
            <div>
              <label className="block text-sm font-medium mb-1.5">Name</label>
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="bg-secondary border-border"
                maxLength={100}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Email</label>
              <Input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="bg-secondary border-border"
                maxLength={255}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Message</label>
              <Textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us about your goals..."
                rows={5}
                className="bg-secondary border-border resize-none"
                maxLength={1000}
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-gradient-primary glow-blue border-0 font-semibold"
            >
              <Send size={16} className="mr-2" /> Send Message
            </Button>
          </form>

          {/* Contact info */}
          <div className="flex flex-col justify-center gap-6">
            <div className="border-gradient rounded-xl bg-card p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center">
                  <MessageCircle className="text-green-500" size={24} />
                </div>
                <div>
                  <h3 className="font-display font-semibold">WhatsApp</h3>
                  <p className="text-muted-foreground text-sm">
                    Chat with us instantly
                  </p>
                </div>
              </div>
              <Button
                asChild
                className="w-full mt-4 bg-green-600 hover:bg-green-700 border-0"
              >
                <a
                  href="https://wa.me/1234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={16} className="mr-2" /> Open WhatsApp
                </a>
              </Button>
            </div>

            <div className="border-gradient rounded-xl bg-card p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Mail className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-display font-semibold">Email Support</h3>
                  <p className="text-muted-foreground text-sm">
                    support@qivoxmedia.com
                  </p>
                </div>
              </div>
              <Button
                asChild
                variant="outline"
                className="w-full mt-4 border-border hover:bg-primary/10 hover:text-primary"
              >
                <a href="mailto:support@qivoxmedia.com">
                  <Mail size={16} className="mr-2" /> Send Email
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
