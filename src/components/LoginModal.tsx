import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const fees = [
  { icon: "🔮", name: "Kundali Reading", price: "₹500" },
  { icon: "💕", name: "Love Match", price: "₹700" },
  { icon: "💼", name: "Career Guide", price: "₹600" },
  { icon: "🏠", name: "Vastu", price: "₹800" },
  { icon: "🔢", name: "Numerology", price: "₹400" },
  { icon: "❓", name: "Prashna Kundali", price: "₹300" },
];

const LoginModal = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", dob: "", city: "" });
  const [showFees, setShowFees] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.dob) return;

    toast({
      title: "🌟 Welcome to Jyotish Darshan!",
      description: "Our team will contact you shortly on WhatsApp.",
    });

    const msg = encodeURIComponent(
      `🌟 New Consultation Request!\n\n👤 Name: ${form.name}\n📧 Email: ${form.email}\n📱 Phone: ${form.phone}\n🎂 Date of Birth: ${form.dob}\n🏙️ City: ${form.city}\n💰 Please share your consultation fees and available slots.\n\n— Sent from Jyotish Darshan Website`
    );
    window.open(`https://wa.me/917493010189?text=${msg}`, "_blank");

    setShowFees(true);
  };

  if (showFees) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm" onClick={() => { setShowFees(false); onClose(); }}>
        <div className="glass-card rounded-xl p-8 max-w-sm w-full gold-border" onClick={(e) => e.stopPropagation()}>
          <h3 className="font-heading text-xl text-primary gold-glow text-center mb-6">💫 Our Consultation Fees</h3>
          <div className="space-y-3 mb-6">
            {fees.map((f) => (
              <div key={f.name} className="flex items-center justify-between bg-secondary/30 rounded-lg px-4 py-2">
                <span className="text-foreground/70 text-sm">{f.icon} {f.name}</span>
                <span className="font-heading text-primary text-sm">{f.price}</span>
              </div>
            ))}
          </div>
          <div className="text-center text-foreground/40 text-xs space-y-1">
            <p>📞 Pay via UPI / Bank Transfer</p>
            <p>✅ Confirmation on WhatsApp</p>
          </div>
          <Button variant="gold" className="w-full mt-6" onClick={() => { setShowFees(false); onClose(); }}>
            Got it!
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm" onClick={onClose}>
      <div className="glass-card rounded-xl p-8 max-w-md w-full gold-border max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="text-center mb-6">
          <h3 className="font-heading text-2xl text-primary gold-glow mb-2">✦ Book Consultation ✦</h3>
          <p className="text-foreground/40 text-sm">Share your details for a personalized reading</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" placeholder="Full Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-secondary/50 border border-primary/20 rounded-lg px-4 py-3 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 font-body" required />
          <input type="email" placeholder="Email Address *" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full bg-secondary/50 border border-primary/20 rounded-lg px-4 py-3 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 font-body" required />
          <input type="tel" placeholder="Phone / WhatsApp *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full bg-secondary/50 border border-primary/20 rounded-lg px-4 py-3 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 font-body" required />
          <input type="date" placeholder="Date of Birth *" value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} className="w-full bg-secondary/50 border border-primary/20 rounded-lg px-4 py-3 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 font-body" required />
          <input type="text" placeholder="City of Birth" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="w-full bg-secondary/50 border border-primary/20 rounded-lg px-4 py-3 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 font-body" />
          <Button variant="gold" className="w-full" type="submit">
            🌟 Submit & Connect on WhatsApp
          </Button>
        </form>

        <button className="w-full text-center text-foreground/30 text-xs mt-4 hover:text-foreground/50" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

export default LoginModal;
