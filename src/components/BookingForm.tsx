import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CalendarDays, CircleCheck as CheckCircle2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import type { Hostel } from "@/data/hostels";

interface BookingFormProps {
  hostel: Hostel;
  onCancel: () => void;
}

const BookingForm = ({ hostel, onCancel }: BookingFormProps) => {
  const [formData, setFormData] = useState({
    user_name: "",
    gender: "",
    age: "",
    phone: "",
    days: 1,
  });
  const [submitting, setSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const total = hostel.pricePerDay * formData.days;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.user_name.trim() || !formData.phone.trim() || !formData.gender || !formData.age) {
      toast.error("Please fill in all required fields");
      return;
    }

    const age = parseInt(formData.age);
    if (isNaN(age) || age < 18 || age > 100) {
      toast.error("Age must be between 18 and 100");
      return;
    }

    setSubmitting(true);

    try {
      const { error } = await supabase.from("bookings").insert([
        {
          hostel_id: hostel.id,
          user_name: formData.user_name,
          gender: formData.gender,
          age: age,
          phone: formData.phone,
          days: formData.days,
          total_amount: total,
        },
      ]);

      if (error) throw error;

      setBookingSuccess(true);
      toast.success("Booking confirmed!");
    } catch (error) {
      console.error("Error creating booking:", error);
      toast.error("Failed to create booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (bookingSuccess) {
    return (
      <div className="bg-card rounded-xl shadow-card border border-border p-6">
        <div className="flex flex-col items-center gap-4 py-6">
          <CheckCircle2 className="h-16 w-16 text-accent" />
          <h3 className="font-display text-xl font-bold text-foreground text-center">
            Booking Confirmed!
          </h3>
          <p className="text-sm text-muted-foreground text-center">
            Your stay at <strong>{hostel.name}</strong> for {formData.days} day{formData.days > 1 ? "s" : ""} has been booked.
          </p>
          <div className="bg-secondary/50 rounded-lg p-4 w-full">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-secondary-foreground">Total Amount</span>
              <span className="font-display text-2xl font-bold text-primary">₹{total}</span>
            </div>
          </div>
          <p className="text-xs text-center text-muted-foreground">
            The owner will contact you at {formData.phone} to confirm your booking.
          </p>
          <Button onClick={onCancel} variant="outline" className="w-full">
            Done
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl shadow-card border border-border p-6">
      <h3 className="font-display text-xl font-bold text-foreground mb-4">
        Book Your Stay
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="user_name">Full Name *</Label>
          <Input
            id="user_name"
            value={formData.user_name}
            onChange={(e) =>
              setFormData({ ...formData, user_name: e.target.value })
            }
            placeholder="Enter your name"
            required
          />
        </div>

        <div>
          <Label htmlFor="gender">Gender *</Label>
          <Select
            value={formData.gender}
            onValueChange={(value) =>
              setFormData({ ...formData, gender: value })
            }
          >
            <SelectTrigger id="gender">
              <SelectValue placeholder="Select gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Male">Male</SelectItem>
              <SelectItem value="Female">Female</SelectItem>
              <SelectItem value="Other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="age">Age *</Label>
          <Input
            id="age"
            type="number"
            min="18"
            max="100"
            value={formData.age}
            onChange={(e) =>
              setFormData({ ...formData, age: e.target.value })
            }
            placeholder="Enter your age"
            required
          />
        </div>

        <div>
          <Label htmlFor="phone">Phone Number *</Label>
          <Input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
            placeholder="Enter phone number"
            required
          />
        </div>

        <div>
          <Label htmlFor="days">Number of Days *</Label>
          <div className="flex items-center gap-3 mt-1">
            <CalendarDays className="h-4 w-4 text-muted-foreground" />
            <Input
              id="days"
              type="number"
              min={1}
              max={30}
              value={formData.days}
              onChange={(e) =>
                setFormData({ ...formData, days: Math.max(1, Number(e.target.value)) })
              }
              className="w-24"
            />
          </div>
        </div>

        <div className="bg-secondary/50 rounded-lg p-4 flex items-center justify-between">
          <span className="text-sm font-medium text-secondary-foreground">
            Total Amount
          </span>
          <span className="font-display text-2xl font-bold text-primary">₹{total}</span>
        </div>

        <div className="flex gap-2">
          <Button type="submit" className="flex-1" disabled={submitting}>
            {submitting ? "Processing..." : "Confirm Booking"}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={submitting}
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
};

export default BookingForm;
