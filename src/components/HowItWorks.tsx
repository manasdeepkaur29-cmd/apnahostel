import { Search, CalendarCheck, CreditCard } from "lucide-react";

const steps = [
  { icon: Search, title: "Search", desc: "Browse PGs & hostels in Noida by location, price, or facilities." },
  { icon: CalendarCheck, title: "Choose Days", desc: "Select how many days you want to stay — no monthly lock-in." },
  { icon: CreditCard, title: "Pay & Stay", desc: "Pay the owner directly and check in the same day." },
];

const HowItWorks = () => (
  <section id="how-it-works" className="py-20 bg-secondary/50">
    <div className="container">
      <h2 className="font-display text-3xl font-bold text-center text-foreground mb-12">How It Works</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {steps.map((s, i) => (
          <div key={i} className="flex flex-col items-center text-center gap-4">
            <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center">
              <s.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground">{s.title}</h3>
            <p className="text-sm text-muted-foreground max-w-xs">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;
