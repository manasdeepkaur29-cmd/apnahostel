import { MapPin, IndianRupee, Star, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface FilterBarProps {
  locations: string[];
  selectedLocation: string;
  onLocationChange: (loc: string) => void;
  priceRange: [number, number];
  onPriceRangeChange: (range: [number, number]) => void;
  minRating: number;
  onMinRatingChange: (r: number) => void;
  selectedType: string;
  onTypeChange: (t: string) => void;
  onClearAll: () => void;
  hasActiveFilters: boolean;
}

const PRICE_OPTIONS: { label: string; range: [number, number] }[] = [
  { label: "All Prices", range: [0, 10000] },
  { label: "Under ₹350", range: [0, 350] },
  { label: "₹350 – ₹500", range: [350, 500] },
  { label: "₹500 – ₹700", range: [500, 700] },
  { label: "₹700+", range: [700, 10000] },
];

const RATING_OPTIONS = [0, 4.0, 4.3, 4.5];

const FilterBar = ({
  locations,
  selectedLocation,
  onLocationChange,
  priceRange,
  onPriceRangeChange,
  minRating,
  onMinRatingChange,
  selectedType,
  onTypeChange,
  onClearAll,
  hasActiveFilters,
}: FilterBarProps) => {
  return (
    <div className="bg-card rounded-lg border border-border p-4 md:p-5 mb-8 shadow-card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-foreground">
          <SlidersHorizontal className="h-4 w-4 text-primary" />
          <span className="font-display font-semibold text-sm">Filters</span>
        </div>
        {hasActiveFilters && (
          <button
            onClick={onClearAll}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
          >
            <X className="h-3 w-3" /> Clear all
          </button>
        )}
      </div>

      <div className="flex flex-col gap-4">
        {/* Type Filter */}
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-2 block">Type</label>
          <div className="flex flex-wrap gap-2">
            {["All", "PG", "Hostel"].map((t) => (
              <Button
                key={t}
                size="sm"
                variant={selectedType === t ? "default" : "outline"}
                className="text-xs h-8"
                onClick={() => onTypeChange(t)}
              >
                {t}
              </Button>
            ))}
          </div>
        </div>

        {/* Location Filter */}
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1">
            <MapPin className="h-3 w-3" /> Location
          </label>
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant={selectedLocation === "All" ? "default" : "outline"}
              className="text-xs h-8"
              onClick={() => onLocationChange("All")}
            >
              All Areas
            </Button>
            {locations.map((loc) => (
              <Button
                key={loc}
                size="sm"
                variant={selectedLocation === loc ? "default" : "outline"}
                className="text-xs h-8"
                onClick={() => onLocationChange(loc)}
              >
                {loc}
              </Button>
            ))}
          </div>
        </div>

        {/* Price + Rating Row */}
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Price Filter */}
          <div className="flex-1">
            <label className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1">
              <IndianRupee className="h-3 w-3" /> Price Range
            </label>
            <div className="flex flex-wrap gap-2">
              {PRICE_OPTIONS.map((opt) => {
                const isActive = priceRange[0] === opt.range[0] && priceRange[1] === opt.range[1];
                return (
                  <Button
                    key={opt.label}
                    size="sm"
                    variant={isActive ? "default" : "outline"}
                    className="text-xs h-8"
                    onClick={() => onPriceRangeChange(opt.range)}
                  >
                    {opt.label}
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Rating Filter */}
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1">
              <Star className="h-3 w-3" /> Min Rating
            </label>
            <div className="flex flex-wrap gap-2">
              {RATING_OPTIONS.map((r) => (
                <Button
                  key={r}
                  size="sm"
                  variant={minRating === r ? "default" : "outline"}
                  className="text-xs h-8"
                  onClick={() => onMinRatingChange(r)}
                >
                  {r === 0 ? "All" : `${r}+`}
                  {r > 0 && <Star className="h-3 w-3 ml-0.5 fill-current" />}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Active filters summary */}
      {hasActiveFilters && (
        <div className="mt-4 pt-3 border-t border-border flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground">Active:</span>
          {selectedType !== "All" && (
            <Badge variant="secondary" className="text-xs">{selectedType}</Badge>
          )}
          {selectedLocation !== "All" && (
            <Badge variant="secondary" className="text-xs">{selectedLocation}</Badge>
          )}
          {!(priceRange[0] === 0 && priceRange[1] === 10000) && (
            <Badge variant="secondary" className="text-xs">
              ₹{priceRange[0]}–₹{priceRange[1] === 10000 ? "∞" : priceRange[1]}
            </Badge>
          )}
          {minRating > 0 && (
            <Badge variant="secondary" className="text-xs">{minRating}+ ★</Badge>
          )}
        </div>
      )}
    </div>
  );
};

export default FilterBar;
