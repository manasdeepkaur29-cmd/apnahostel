import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CalendarDays, CreditCard, CheckCircle2 } from "lucide-react";
import type { Hostel } from "@/data/hostels";

interface PaymentDialogProps {
  hostel: Hostel | null;
  open: boolean;
  onClose: () => void;
}

const PaymentDialog = ({ hostel, open, onClose }: PaymentDialogProps) => {
  const [days, setDays] = useState(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [paid, setPaid] = useState(false);

  if (!hostel) return null;

  const total = hostel.pricePerDay * days;

  const handlePay = () => {
    if (!name.trim() || !phone.trim()) return;
    setPaid(true);
  };

  const handleClose = () => {
    setPaid(false);
    setDays(1);
    setName("");
    setPhone("");
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        {paid ? (
          <div className="flex flex-col items-center gap-4 py-6">
            <CheckCircle2 className="h-16 w-16 text-accent" />
            <h3 className="font-display text-xl font-bold text-foreground">Booking Confirmed!</h3>
            <p className="text-sm text-muted-foreground text-center">
              Your stay at <strong>{hostel.name}</strong> for {days} day{days > 1 ? "s" : ""} has been booked. Total: ₹{total}
            </p>
            <Button onClick={handleClose}>Done</Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="font-display">Book {hostel.name}</DialogTitle>
              <DialogDescription>Owner: {hostel.ownerName} · ₹{hostel.pricePerDay}/day</DialogDescription>
            </DialogHeader>

            <div className="flex flex-col gap-4 mt-2">
              <div>
                <Label htmlFor="guest-name">Your Name</Label>
                <Input id="guest-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" />
              </div>
              <div>
                <Label htmlFor="guest-phone">Phone Number</Label>
                <Input id="guest-phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Enter phone number" />
              </div>
              <div>
                <Label htmlFor="days">Number of Days</Label>
                <div className="flex items-center gap-3 mt-1">
                  <CalendarDays className="h-4 w-4 text-muted-foreground" />
                  <Input
                    id="days"
                    type="number"
                    min={1}
                    max={30}
                    value={days}
                    onChange={(e) => setDays(Math.max(1, Number(e.target.value)))}
                    className="w-24"
                  />
                </div>
              </div>

              <div className="bg-secondary rounded-lg p-4 flex items-center justify-between">
                <span className="text-sm font-medium text-secondary-foreground">Total Amount</span>
                <span className="font-display text-2xl font-bold text-primary">₹{total}</span>
              </div>

              <Button onClick={handlePay} className="w-full gap-2">
                <CreditCard className="h-4 w-4" /> Pay ₹{total}
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default PaymentDialog;
