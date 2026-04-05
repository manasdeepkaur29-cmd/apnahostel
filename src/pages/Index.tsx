import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HostelCard from "@/components/HostelCard";
import FilterBar from "@/components/FilterBar";
import HostelDetailDialog from "@/components/HostelDetailDialog";
import PaymentDialog from "@/components/PaymentDialog";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";
import { hostels, type Hostel } from "@/data/hostels";

const LOCATIONS = [...new Set(hostels.map((h) => h.location))];

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [minRating, setMinRating] = useState(0);
  const [selectedType, setSelectedType] = useState("All");

  const [detailHostel, setDetailHostel] = useState<Hostel | null>(null);
  const [bookingHostel, setBookingHostel] = useState<Hostel | null>(null);

  const hasActiveFilters =
    selectedLocation !== "All" ||
    !(priceRange[0] === 0 && priceRange[1] === 10000) ||
    minRating > 0 ||
    selectedType !== "All";

  const clearAllFilters = () => {
    setSelectedLocation("All");
    setPriceRange([0, 10000]);
    setMinRating(0);
    setSelectedType("All");
  };

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return hostels.filter((h) => {
      if (q && !(
        h.name.toLowerCase().includes(q) ||
        h.location.toLowerCase().includes(q) ||
        h.area.toLowerCase().includes(q) ||
        h.type.toLowerCase().includes(q)
      )) return false;
      if (selectedLocation !== "All" && h.location !== selectedLocation) return false;
      if (h.pricePerDay < priceRange[0] || h.pricePerDay > priceRange[1]) return false;
      if (h.rating < minRating) return false;
      if (selectedType !== "All" && h.type !== selectedType) return false;
      return true;
    });
  }, [searchQuery, selectedLocation, priceRange, minRating, selectedType]);

  const handleBookFromDetail = (hostel: Hostel) => {
    setDetailHostel(null);
    setBookingHostel(hostel);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <HeroSection searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <section id="listings" className="py-16">
        <div className="container">
          <h2 className="font-display text-3xl font-bold text-foreground mb-2">
            PGs & Hostels in Noida
          </h2>
          <p className="text-muted-foreground mb-6">
            {filtered.length} {filtered.length === 1 ? "option" : "options"} available for daily stay
          </p>

          <FilterBar
            locations={LOCATIONS}
            selectedLocation={selectedLocation}
            onLocationChange={setSelectedLocation}
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
            minRating={minRating}
            onMinRatingChange={setMinRating}
            selectedType={selectedType}
            onTypeChange={setSelectedType}
            onClearAll={clearAllFilters}
            hasActiveFilters={hasActiveFilters}
          />

          {filtered.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((h) => (
                <HostelCard key={h.id} hostel={h} onViewDetails={setDetailHostel} />
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-12">
              No listings match your filters. Try adjusting them.
            </p>
          )}
        </div>
      </section>

      <HowItWorks />
      <Footer />

      <HostelDetailDialog
        hostel={detailHostel}
        open={!!detailHostel}
        onClose={() => setDetailHostel(null)}
        onBookNow={handleBookFromDetail}
      />

      <PaymentDialog
        hostel={bookingHostel}
        open={!!bookingHostel}
        onClose={() => setBookingHostel(null)}
      />
    </div>
  );
};

export default Index;
