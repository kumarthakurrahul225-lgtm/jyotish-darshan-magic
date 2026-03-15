import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";

const predictions = [
  "The stars indicate a period of growth and transformation. Jupiter's blessing is upon you — expect unexpected abundance.",
  "Venus favors your emotional life. Relationships deepen. A creative pursuit could bring recognition and joy.",
  "Saturn's transit suggests disciplined efforts will be rewarded. Focus on long-term goals. Patience is your greatest ally.",
  "Mercury enhances your communication. Ideal time for negotiations, writing, or learning. Knowledge is your power.",
  "Mars energizes your ambitions. Take bold action. Physical health improves with attention. Victory is near.",
  "The Moon illuminates your inner world. Trust your intuition. Spiritual practices bring profound peace.",
  "Rahu's influence brings unconventional opportunities. Think outside the box. Technology and innovation favor you.",
];

const sunSigns = ["Aries ♈", "Taurus ♉", "Gemini ♊", "Cancer ♋", "Leo ♌", "Virgo ♍", "Libra ♎", "Scorpio ♏", "Sagittarius ♐", "Capricorn ♑", "Aquarius ♒", "Pisces ♓"];
const moonSigns = ["Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra", "Punarvasu", "Pushya", "Ashlesha", "Magha", "Purva Phalguni", "Uttara Phalguni"];

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const KundaliTool = () => {
  const [form, setForm] = useState({ name: "", day: "", month: "", year: "", time: "", city: "" });
  const [result, setResult] = useState<null | { sun: string; moon: string; prediction: string }>(null);
  const [loading, setLoading] = useState(false);

  const years = useMemo(() => {
    const arr: number[] = [];
    for (let y = new Date().getFullYear(); y >= 1940; y--) arr.push(y);
    return arr;
  }, []);

  const days = useMemo(() => {
    const m = parseInt(form.month);
    const y = parseInt(form.year) || 2000;
    const max = m ? new Date(y, m, 0).getDate() : 31;
    return Array.from({ length: max }, (_, i) => i + 1);
  }, [form.month, form.year]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.day || !form.month || !form.year) return;
    setLoading(true);
    setResult(null);
    const dob = `${form.year}-${form.month}-${form.day}`;
    setTimeout(() => {
      const hash = dob.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
      setResult({
        sun: sunSigns[hash % 12],
        moon: moonSigns[hash % 12],
        prediction: predictions[hash % predictions.length],
      });
      setLoading(false);
    }, 3000);
  };

  const selectClass = "w-full bg-secondary/50 border border-primary/20 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary/50 font-body appearance-none";

  return (
    <section className="py-20 relative z-10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-primary/60 font-heading tracking-[0.3em] text-xs uppercase mb-2">Free Tool</p>
          <h2 className="text-3xl md:text-4xl font-heading font-bold gold-shimmer mb-4">Kundali Preview</h2>
          <div className="w-24 h-0.5 gold-gradient-bg mx-auto" />
        </div>

        <div className="max-w-lg mx-auto glass-card rounded-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="text" placeholder="Your Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-secondary/50 border border-primary/20 rounded-lg px-4 py-3 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 font-body" required />
            
            <div className="grid grid-cols-3 gap-2">
              <select value={form.day} onChange={(e) => setForm({ ...form, day: e.target.value })} className={selectClass} required>
                <option value="" disabled>Day</option>
                {days.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
              <select value={form.month} onChange={(e) => setForm({ ...form, month: e.target.value })} className={selectClass} required>
                <option value="" disabled>Month</option>
                {months.map((m, i) => <option key={m} value={i + 1}>{m.slice(0, 3)}</option>)}
              </select>
              <select value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} className={selectClass} required>
                <option value="" disabled>Year</option>
                {years.map((y) => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>

            <input type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="w-full bg-secondary/50 border border-primary/20 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary/50 font-body" />
            <input type="text" placeholder="City of Birth" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="w-full bg-secondary/50 border border-primary/20 rounded-lg px-4 py-3 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 font-body" />
            <Button variant="gold" className="w-full" type="submit" disabled={loading}>
              {loading ? "✨ Reading the Stars..." : "🔮 Generate Kundali Preview"}
            </Button>
          </form>

          {loading && (
            <div className="text-center mt-8">
              <div className="text-4xl animate-spin-slow inline-block">☉</div>
              <p className="text-primary/60 mt-2 font-heading text-sm animate-pulse">Consulting the cosmic charts...</p>
            </div>
          )}

          {result && !loading && (
            <div className="mt-8 border-t border-primary/20 pt-6 text-center">
              <h3 className="font-heading text-primary gold-glow text-lg mb-4">✦ {form.name}'s Cosmic Blueprint ✦</h3>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-secondary/30 rounded-lg p-3">
                  <div className="text-xs text-foreground/40 mb-1">Sun Sign</div>
                  <div className="font-heading text-primary text-sm">{result.sun}</div>
                </div>
                <div className="bg-secondary/30 rounded-lg p-3">
                  <div className="text-xs text-foreground/40 mb-1">Nakshatra</div>
                  <div className="font-heading text-primary text-sm">{result.moon}</div>
                </div>
              </div>
              <p className="text-foreground/60 text-sm italic leading-relaxed">"{result.prediction}"</p>
              <p className="text-foreground/30 text-xs mt-4">For a complete detailed reading, book a consultation.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default KundaliTool;
