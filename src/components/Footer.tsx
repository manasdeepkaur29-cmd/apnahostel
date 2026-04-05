import { Home, Mail, Phone } from "lucide-react";

const Footer = () => (
  <footer id="contact" className="bg-foreground text-primary-foreground py-12">
    <div className="container grid md:grid-cols-3 gap-8">
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Home className="h-5 w-5 text-primary" />
          <span className="font-display text-lg font-bold">APNAHOSTEL</span>
        </div>
        <p className="text-sm text-primary-foreground/60">Daily accommodation for students & travellers in Noida. No monthly subscriptions.</p>
      </div>
      <div>
        <h4 className="font-display font-semibold mb-3">Quick Links</h4>
        <div className="flex flex-col gap-2 text-sm text-primary-foreground/60">
          <a href="#listings" className="hover:text-primary transition-colors">Browse Listings</a>
          <a href="#how-it-works" className="hover:text-primary transition-colors">How It Works</a>
        </div>
      </div>
      <div>
        <h4 className="font-display font-semibold mb-3">Contact Us</h4>
        <div className="flex flex-col gap-2 text-sm text-primary-foreground/60">
          <span className="flex items-center gap-2"><Mail className="h-4 w-4" /> support@apnahostel.com</span>
          <span className="flex items-center gap-2"><Phone className="h-4 w-4" /> +91 98765 43210</span>
        </div>
      </div>
    </div>
    <div className="container mt-8 pt-6 border-t border-primary-foreground/10 text-center text-xs text-primary-foreground/40">
      © 2026 APNAHOSTEL. All rights reserved.
    </div>
  </footer>
);

export default Footer;
