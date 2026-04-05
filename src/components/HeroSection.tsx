import { Search } from "lucide-react";
import heroImg from "@/assets/hero-hostel.jpg";

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

const HeroSection = ({ searchQuery, onSearchChange }: HeroSectionProps) => {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImg} alt="APNAHOSTEL hero" className="w-full h-full object-cover" width={1920} height={800} />
        <div className="absolute inset-0 bg-foreground/60" />
      </div>

      <div className="relative container py-24 md:py-36 flex flex-col items-center text-center gap-6">
        <h1 className="font-display text-4xl md:text-6xl font-bold text-primary-foreground leading-tight animate-fade-up">
          Daily Stay. <span className="text-primary">No Commitments.</span>
        </h1>
        <p className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl animate-fade-up" style={{ animationDelay: "0.1s" }}>
          Find PGs & Hostels in Noida with per-day pricing. Perfect for students, travellers & working professionals.
        </p>

        <div className="w-full max-w-xl mt-4 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <div className="flex items-center bg-card rounded-lg shadow-card overflow-hidden">
            <Search className="ml-4 h-5 w-5 text-muted-foreground shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by name, location, or area..."
              className="flex-1 px-4 py-4 bg-transparent text-foreground placeholder:text-muted-foreground outline-none text-sm"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
