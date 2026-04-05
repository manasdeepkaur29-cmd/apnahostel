import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HostelCard from "@/components/HostelCard";
import PaymentDialog from "@/components/PaymentDialog";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";
import { hostels, type Hostel } from "@/data/hostels";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedHostel, setSelectedHostel] = useState<Hostel | null>(null);

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase();
    if (!q) return hostels;
    return hostels.filter(
      (h) =>
        h.name.toLowerCase().includes(q) ||
        h.location.toLowerCase().includes(q) ||
        h.area.toLowerCase().includes(q) ||
        h.type.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <HeroSection searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <section id="listings" className="py-16">
        <div className="container">
          <h2 className="font-display text-3xl font-bold text-foreground mb-2">
            PGs & Hostels in Noida
          </h2>
          <p className="text-muted-foreground mb-8">
            {filtered.length} {filtered.length === 1 ? "option" : "options"} available for daily stay
          </p>

          {filtered.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((h) => (
                <HostelCard key={h.id} hostel={h} onBookNow={setSelectedHostel} />
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-12">No listings match your search. Try a different keyword.</p>
          )}
        </div>
      </section>

      <HowItWorks />
      <Footer />

      <PaymentDialog
        hostel={selectedHostel}
        open={!!selectedHostel}
        onClose={() => setSelectedHostel(null)}
      />
    </div>
  );
};

export default Index;
