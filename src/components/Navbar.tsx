import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";

const services = [
  { label: "Social Media", href: "/social-media" },
  { label: "Web Development", href: "/web-development" },
  { label: "Branding", href: "/branding" },
  { label: "Creative Services", href: "/designing" },
];

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "#", dropdown: services },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="text-2xl font-display font-bold text-gradient">
          QivoxMedia
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((l) =>
            l.dropdown ? (
              <div
                key={l.label}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  {l.label} <ChevronDown size={14} />
                </button>
                {dropdownOpen && (
                  <div className="absolute top-full left-0 mt-2 w-48 rounded-lg border border-border bg-card shadow-xl py-2">
                    {l.dropdown.map((s) => (
                      <Link
                        key={s.href}
                        to={s.href}
                        className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                      >
                        {s.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={l.href}
                to={l.href}
                className={`text-sm transition-colors ${
                  location.pathname === l.href
                    ? "text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {l.label}
              </Link>
            )
          )}
          <Button asChild className="bg-gradient-primary glow-blue border-0">
            <Link to="/contact">Book Consultation</Link>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border px-4 pb-4">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="block py-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            Home
          </Link>
          <div className="py-2">
            <span className="text-xs uppercase tracking-wider text-muted-foreground/60">Services</span>
            {services.map((s) => (
              <Link
                key={s.href}
                to={s.href}
                onClick={() => setOpen(false)}
                className="block py-2 pl-3 text-muted-foreground hover:text-foreground transition-colors"
              >
                {s.label}
              </Link>
            ))}
          </div>
          <Link
            to="/blog"
            onClick={() => setOpen(false)}
            className="block py-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            Blog
          </Link>
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="block py-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            Contact
          </Link>
          <Button asChild className="w-full mt-2 bg-gradient-primary glow-blue border-0">
            <Link to="/contact">Book Consultation</Link>
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
