import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  ArrowLeft,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ReviewSection from "@/components/ReviewSection";
import BookingForm from "@/components/BookingForm";
import { hostels, type Hostel } from "@/data/hostels";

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

const HostelDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hostel, setHostel] = useState<Hostel | null>(null);
  const [showBookingForm, setShowBookingForm] = useState(false);

  useEffect(() => {
    const found = hostels.find((h) => h.id === id);
    if (found) {
      setHostel(found);
    } else {
      navigate("/listings");
    }
  }, [id, navigate]);

  if (!hostel) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="container py-8">
        <Button
          variant="ghost"
          onClick={() => navigate("/listings")}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Listings
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="relative h-96 overflow-hidden rounded-xl mb-6">
              <img
                src={hostel.image}
                alt={hostel.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex gap-2 mb-3">
                  <Badge className="bg-primary text-primary-foreground">
                    {hostel.type}
                  </Badge>
                  <Badge variant="secondary">{hostel.gender}</Badge>
                </div>
                <h1 className="font-display text-3xl font-bold text-primary-foreground mb-2">
                  {hostel.name}
                </h1>
              </div>
              <div className="absolute top-6 right-6 bg-card/90 backdrop-blur-sm rounded-lg px-3 py-2 flex items-center gap-2">
                <Star className="h-5 w-5 text-primary fill-primary" />
                <span className="text-lg font-bold text-foreground">
                  {hostel.rating}
                </span>
              </div>
            </div>

            <Tabs defaultValue="details" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="space-y-6 mt-6">
                <div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <User className="h-4 w-4 text-primary" />
                    <span>
                      Managed by <strong className="text-foreground">{hostel.ownerName}</strong>
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                    <span>
                      {hostel.location} — {hostel.area}
                    </span>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="font-display font-semibold text-foreground mb-4">
                    Facilities & Amenities
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {hostel.facilities.map((f) => (
                      <div
                        key={f}
                        className="flex items-center gap-3 bg-secondary rounded-lg px-4 py-3"
                      >
                        <span className="text-primary">{getFacilityIcon(f)}</span>
                        <span className="text-sm font-medium text-secondary-foreground">
                          {f}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Utensils className="h-5 w-5 text-accent" /> Food Services
                  </h3>
                  <div className="flex flex-wrap gap-3">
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
                    <p className="text-sm text-muted-foreground">
                      No food services available
                    </p>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="mt-6">
                <ReviewSection hostelId={hostel.id} />
              </TabsContent>
            </Tabs>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-8">
              {!showBookingForm ? (
                <div className="bg-card rounded-xl shadow-card border border-border p-6">
                  <div className="mb-6">
                    <span className="text-sm text-muted-foreground block mb-1">
                      Per day price
                    </span>
                    <span className="font-display text-4xl font-bold text-primary">
                      ₹{hostel.pricePerDay}
                    </span>
                    <span className="text-sm text-muted-foreground"> / day</span>
                  </div>
                  <Button
                    size="lg"
                    className="w-full"
                    onClick={() => setShowBookingForm(true)}
                  >
                    Book Now
                  </Button>
                </div>
              ) : (
                <BookingForm
                  hostel={hostel}
                  onCancel={() => setShowBookingForm(false)}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default HostelDetails;
