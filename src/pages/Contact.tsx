import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Mail, MessageCircle, MapPin, Phone, Send, Instagram, Facebook } from "lucide-react";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    profileLink: "",
    phone: "",
    date: "",
    time: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.firstName.trim() || !form.phone.trim() || !form.message.trim()) {
      toast({ title: "Please fill out all required fields", variant: "destructive" });
      return;
    }
    toast({ title: "Consultation booked!", description: "We'll confirm your appointment shortly." });
    setForm({ firstName: "", lastName: "", profileLink: "", phone: "", date: "", time: "", message: "" });
  };

  const update = (field: string, value: string) => setForm((f) => ({ ...f, [field]: value }));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageHeader
        title="Book a"
        highlight="Consultation"
        description="Ready to grow? Fill out the form below and our team will reach out to schedule your free consultation."
        breadcrumb="Contact"
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 max-w-6xl mx-auto">
            {/* Form */}
            <form onSubmit={handleSubmit} className="lg:col-span-3 border-gradient rounded-2xl bg-card p-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium mb-1.5">First Name *</label>
                  <Input value={form.firstName} onChange={(e) => update("firstName", e.target.value)} placeholder="John" className="bg-secondary border-border" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Last Name</label>
                  <Input value={form.lastName} onChange={(e) => update("lastName", e.target.value)} placeholder="Doe" className="bg-secondary border-border" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Profile / Website Link</label>
                <Input value={form.profileLink} onChange={(e) => update("profileLink", e.target.value)} placeholder="https://instagram.com/yourprofile" className="bg-secondary border-border" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Phone *</label>
                  <Input type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+1 234 567 8900" className="bg-secondary border-border" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Preferred Date</label>
                  <Input type="date" value={form.date} onChange={(e) => update("date", e.target.value)} className="bg-secondary border-border" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Preferred Time</label>
                  <Input type="time" value={form.time} onChange={(e) => update("time", e.target.value)} className="bg-secondary border-border" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Message *</label>
                <Textarea value={form.message} onChange={(e) => update("message", e.target.value)} placeholder="Tell us about your goals and what services you're interested in..." rows={5} className="bg-secondary border-border resize-none" />
              </div>
              <Button type="submit" className="w-full bg-gradient-primary glow-blue border-0 font-semibold py-6 text-base">
                <Send size={18} className="mr-2" /> Book Consultation
              </Button>
            </form>

            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-5">
              <div className="border-gradient rounded-xl bg-card p-6">
                <h3 className="font-display font-semibold text-lg mb-4">Get in Touch</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <Mail size={18} className="mt-0.5 text-primary shrink-0" />
                    <div>
                      <div className="text-sm font-medium">Email</div>
                      <a href="mailto:qivoxmedia1@gmail.com" className="text-sm text-muted-foreground hover:text-foreground transition-colors">qivoxmedia1@gmail.com</a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone size={18} className="mt-0.5 text-primary shrink-0" />
                    <div>
                      <div className="text-sm font-medium">WhatsApp</div>
                      <a href="https://wa.me/17373203008" className="text-sm text-muted-foreground hover:text-foreground transition-colors">+1 (737) 320-3008</a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin size={18} className="mt-0.5 text-primary shrink-0" />
                    <div>
                      <div className="text-sm font-medium">Office</div>
                      <span className="text-sm text-muted-foreground">Wenlock Road, London, N1 7GU, UK</span>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="border-gradient rounded-xl bg-card p-6">
                <h3 className="font-display font-semibold text-lg mb-4">Quick Connect</h3>
                <div className="space-y-3">
                  <Button asChild className="w-full bg-green-600 hover:bg-green-700 border-0">
                    <a href="https://wa.me/17373203008" target="_blank" rel="noopener noreferrer">
                      <MessageCircle size={18} className="mr-2" /> Chat on WhatsApp
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="w-full border-border hover:bg-primary/10 hover:text-primary">
                    <a href="mailto:qivoxmedia1@gmail.com">
                      <Mail size={18} className="mr-2" /> Send Email
                    </a>
                  </Button>
                </div>
              </div>

              <div className="border-gradient rounded-xl bg-card p-6">
                <h3 className="font-display font-semibold text-lg mb-4">Follow Us</h3>
                <div className="flex gap-3">
                  <a href="https://instagram.com/ellisa__jhonson" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors">
                    <Instagram size={20} />
                  </a>
                  <a href="https://facebook.com/Ellisa.Jhonson" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors">
                    <Facebook size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
