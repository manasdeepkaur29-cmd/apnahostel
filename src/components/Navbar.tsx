import { useState } from "react";
import { Home, Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
      <div className="container flex items-center justify-between h-16">
        <a href="/" className="flex items-center gap-2">
          <Home className="h-6 w-6 text-primary" />
          <span className="font-display text-xl font-bold tracking-tight text-foreground">
            APNA<span className="text-primary">HOSTEL</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#listings" className="text-muted-foreground hover:text-primary transition-colors">Listings</a>
          <a href="#how-it-works" className="text-muted-foreground hover:text-primary transition-colors">How It Works</a>
          <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-foreground"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-card px-6 py-4 flex flex-col gap-3 text-sm font-medium">
          <a href="#listings" onClick={() => setOpen(false)} className="text-muted-foreground hover:text-primary">Listings</a>
          <a href="#how-it-works" onClick={() => setOpen(false)} className="text-muted-foreground hover:text-primary">How It Works</a>
          <a href="#contact" onClick={() => setOpen(false)} className="text-muted-foreground hover:text-primary">Contact</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
