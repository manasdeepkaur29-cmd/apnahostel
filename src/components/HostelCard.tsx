import { MapPin, Star, Utensils, Wifi, Wind, Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Hostel } from "@/data/hostels";

interface HostelCardProps {
  hostel: Hostel;
  onViewDetails: (hostel: Hostel) => void;
}

const facilityIcon = (f: string) => {
  if (f.toLowerCase().includes("wi-fi")) return <Wifi className="h-3.5 w-3.5" />;
  if (f.toLowerCase().includes("ac")) return <Wind className="h-3.5 w-3.5" />;
  if (f.toLowerCase().includes("cctv")) return <Shield className="h-3.5 w-3.5" />;
  return null;
};

const HostelCard = ({ hostel, onViewDetails }: HostelCardProps) => {
  return (
    <div className="group bg-card rounded-lg overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-300">
      <div className="relative h-48 overflow-hidden">
        <img
          src={hostel.image}
          alt={hostel.name}
          loading="lazy"
          width={640}
          height={512}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge className="bg-primary text-primary-foreground text-xs">{hostel.type}</Badge>
          <Badge variant="secondary" className="text-xs">{hostel.gender}</Badge>
        </div>
        <div className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm rounded-md px-2 py-1 flex items-center gap-1">
          <Star className="h-3.5 w-3.5 text-primary fill-primary" />
          <span className="text-xs font-semibold text-foreground">{hostel.rating}</span>
        </div>
      </div>

      <div className="p-4 flex flex-col gap-3">
        <div>
          <h3 className="font-display font-semibold text-foreground text-lg leading-snug">{hostel.name}</h3>
          <p className="text-xs text-muted-foreground mt-0.5">by {hostel.ownerName}</p>
        </div>

        <div className="flex items-start gap-1.5 text-muted-foreground">
          <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
          <span className="text-sm">{hostel.location} — {hostel.area}</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {hostel.facilities.slice(0, 4).map((f) => (
            <span key={f} className="inline-flex items-center gap-1 text-xs bg-secondary text-secondary-foreground rounded-md px-2 py-0.5">
              {facilityIcon(f)} {f}
            </span>
          ))}
          {hostel.facilities.length > 4 && (
            <span className="text-xs text-muted-foreground">+{hostel.facilities.length - 4} more</span>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Utensils className="h-3.5 w-3.5 text-accent" />
          <span>{hostel.foodServices.join(", ")}</span>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div>
            <span className="font-display text-2xl font-bold text-primary">₹{hostel.pricePerDay}</span>
            <span className="text-xs text-muted-foreground"> / day</span>
          </div>
          <Button size="sm" onClick={() => onViewDetails(hostel)}>View Details</Button>
        </div>
      </div>
    </div>
  );
};

export default HostelCard;
