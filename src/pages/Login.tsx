import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Chrome as Home, MapPin } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();
  const [city, setCity] = useState("Noida");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.toLowerCase().includes("noida")) {
      navigate("/listings");
    } else {
      alert("Currently we only operate in Noida. Please select Noida.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-accent/10">
      <div className="w-full max-w-md p-8">
        <div className="bg-card rounded-2xl shadow-card p-8 border border-border">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Home className="h-8 w-8 text-primary" />
            <span className="font-display text-2xl font-bold tracking-tight text-foreground">
              APNA<span className="text-primary">HOSTEL</span>
            </span>
          </div>

          <h1 className="font-display text-2xl font-bold text-center text-foreground mb-2">
            Welcome Back!
          </h1>
          <p className="text-center text-muted-foreground mb-6">
            Find your perfect PG or Hostel in Noida
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="city" className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                Select City
              </Label>
              <Input
                id="city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter city name"
                className="mt-1.5"
                required
              />
              <p className="text-xs text-muted-foreground mt-1.5">
                Currently available: Noida
              </p>
            </div>

            <Button type="submit" className="w-full" size="lg">
              Browse PGs & Hostels
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-xs text-center text-muted-foreground">
              Daily accommodation • No monthly subscriptions • Student-friendly
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
