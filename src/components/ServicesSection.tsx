import { Button } from "@/components/ui/button";

const services = [
  { icon: "🔮", title: "Kundali / Birth Chart", desc: "Complete birth chart analysis with dasha predictions and planetary positions.", price: "₹500" },
  { icon: "💕", title: "Love & Marriage", desc: "Compatibility matching, manglik dosha check, and relationship timing.", price: "₹700" },
  { icon: "💼", title: "Career & Finance", desc: "Career path guidance, business decisions, and wealth yogas analysis.", price: "₹600" },
  { icon: "🏠", title: "Vastu Shastra", desc: "Home and office Vastu analysis with practical remedies.", price: "₹800" },
  { icon: "🔢", title: "Numerology", desc: "Name correction, lucky numbers, and life path analysis.", price: "₹400" },
  { icon: "❓", title: "Prashna Kundali", desc: "Urgent question? Get instant cosmic answers through Prashna chart.", price: "₹300" },
];

const ServicesSection = ({ onOpenLogin }: { onOpenLogin: () => void }) => {
  return (
    <section id="services" className="py-20 relative z-10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-primary/60 font-heading tracking-[0.3em] text-xs uppercase mb-2">Services</p>
          <h2 className="text-3xl md:text-4xl font-heading font-bold gold-shimmer mb-4">Sacred Consultations</h2>
          <div className="w-24 h-0.5 gold-gradient-bg mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.title} className="glass-card rounded-xl p-6 transition-all duration-300 group flex flex-col">
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="font-heading text-lg text-primary mb-2">{s.title}</h3>
              <p className="text-foreground/50 text-sm mb-4 flex-1">{s.desc}</p>
              <div className="flex items-center justify-between mt-auto">
                <span className="font-heading text-xl text-primary gold-glow">{s.price}</span>
                <Button variant="goldOutline" size="sm" onClick={onOpenLogin}>Book Now</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
