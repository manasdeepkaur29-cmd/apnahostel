import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  MapPin,
  Star,
  Utensils,
  Wifi,
  Wind,
  Shield,
  User,
  Dumbbell,
  Car,
  Zap,
  Tv,
  CookingPot,
  Lock,
  Droplets,
  SprayCan,
  CheckCircle2,
} from "lucide-react";
import type { Hostel } from "@/data/hostels";

interface HostelDetailDialogProps {
  hostel: Hostel | null;
  open: boolean;
  onClose: () => void;
  onBookNow: (hostel: Hostel) => void;
}

const getFacilityIcon = (f: string) => {
  const lower = f.toLowerCase();
  if (lower.includes("wi-fi")) return <Wifi className="h-5 w-5" />;
  if (lower.includes("ac")) return <Wind className="h-5 w-5" />;
  if (lower.includes("cctv")) return <Shield className="h-5 w-5" />;
  if (lower.includes("gym")) return <Dumbbell className="h-5 w-5" />;
  if (lower.includes("parking")) return <Car className="h-5 w-5" />;
  if (lower.includes("power")) return <Zap className="h-5 w-5" />;
  if (lower.includes("tv")) return <Tv className="h-5 w-5" />;
  if (lower.includes("kitchen")) return <CookingPot className="h-5 w-5" />;
  if (lower.includes("locker")) return <Lock className="h-5 w-5" />;
  if (lower.includes("water")) return <Droplets className="h-5 w-5" />;
  if (lower.includes("laundry")) return <SprayCan className="h-5 w-5" />;
  if (lower.includes("housekeeping")) return <SprayCan className="h-5 w-5" />;
  return <CheckCircle2 className="h-5 w-5" />;
};

const HostelDetailDialog = ({ hostel, open, onClose, onBookNow }: HostelDetailDialogProps) => {
  if (!hostel) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto p-0">
        {/* Hero Image */}
        <div className="relative h-56 sm:h-72 overflow-hidden rounded-t-lg">
          <img
            src={hostel.image}
            alt={hostel.name}
            className="w-full h-full object-cover"
            width={640}
            height={512}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex gap-2 mb-2">
              <Badge className="bg-primary text-primary-foreground">{hostel.type}</Badge>
              <Badge variant="secondary">{hostel.gender}</Badge>
            </div>
            <h2 className="font-display text-2xl font-bold text-primary-foreground">{hostel.name}</h2>
          </div>
          <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm rounded-lg px-3 py-1.5 flex items-center gap-1.5">
            <Star className="h-4 w-4 text-primary fill-primary" />
            <span className="text-sm font-bold text-foreground">{hostel.rating}</span>
          </div>
        </div>

        <div className="p-5 sm:p-6 flex flex-col gap-5">
          {/* Owner & Location */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <User className="h-4 w-4 text-primary" />
              <span>Managed by <strong className="text-foreground">{hostel.ownerName}</strong></span>
            </div>
            <div className="flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
              <span>{hostel.location} — {hostel.area}</span>
            </div>
          </div>

          <Separator />

          {/* Facilities */}
          <div>
            <h3 className="font-display font-semibold text-foreground mb-3">Facilities & Amenities</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {hostel.facilities.map((f) => (
                <div
                  key={f}
                  className="flex items-center gap-2.5 bg-secondary rounded-lg px-3 py-2.5"
                >
                  <span className="text-primary">{getFacilityIcon(f)}</span>
                  <span className="text-sm font-medium text-secondary-foreground">{f}</span>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Food Services */}
          <div>
            <h3 className="font-display font-semibold text-foreground mb-3 flex items-center gap-2">
              <Utensils className="h-4 w-4 text-accent" /> Food Services
            </h3>
            <div className="flex flex-wrap gap-2">
              {hostel.foodServices.map((f) => (
                <div
                  key={f}
                  className="flex items-center gap-2 bg-accent/10 rounded-lg px-4 py-2"
                >
                  <CheckCircle2 className="h-4 w-4 text-accent" />
                  <span className="text-sm font-medium text-foreground">{f}</span>
                </div>
              ))}
            </div>
            {hostel.foodServices.length === 0 && (
              <p className="text-sm text-muted-foreground">No food services available</p>
            )}
          </div>

          <Separator />

          {/* Pricing & Book */}
          <div className="flex items-center justify-between bg-secondary/50 rounded-lg p-4">
            <div>
              <span className="text-xs text-muted-foreground block">Per day price</span>
              <span className="font-display text-3xl font-bold text-primary">₹{hostel.pricePerDay}</span>
              <span className="text-sm text-muted-foreground"> / day</span>
            </div>
            <Button size="lg" onClick={() => onBookNow(hostel)} className="px-8">
              Book Now
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default HostelDetailDialog;
