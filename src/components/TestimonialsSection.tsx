import { useState, useEffect } from "react";

const testimonials = [
  { name: "Priya Sharma", city: "Mumbai", rating: 5, text: "His kundali reading was shockingly accurate. He predicted my promotion exactly 3 months before it happened. Truly blessed to have consulted him." }, He predicted my promotion exactly 3 months before it happened. Truly blessed to have consulted him." }, kundali reading was shockingly accurate. He predicted my promotion exactly 3 months before it happened. Truly blessed to have consulted him." },
  { name: "Rahul Verma", city: "Delhi", rating: 5, text: "I was skeptical at first, but his marriage compatibility analysis saved my family from a wrong alliance. The girl's kundali had serious manglik dosha he identified immediately." },
  { name: "Anita Gupta", city: "Bangalore", rating: 5, text: "His Vastu remedies transformed the energy of our home. My husband's business started flourishing within weeks of implementing the changes. Highly recommended!" },
  { name: "Vikram Singh", city: "Jaipur", rating: 4, text: "The career guidance session was eye-opening. He accurately described my strengths and suggested the perfect time to start my new venture. Absolutely worth it." },
];

const TestimonialsSection = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setActive((p) => (p + 1) % testimonials.length), 5000);
    return () => clearInterval(interval);
  }, []);

  const t = testimonials[active];

  return (
    <section id="testimonials" className="py-20 relative z-10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-primary/60 font-heading tracking-[0.3em] text-xs uppercase mb-2">Testimonials</p>
          <h2 className="text-3xl md:text-4xl font-heading font-bold gold-shimmer mb-4">What Clients Say</h2>
          <div className="w-24 h-0.5 gold-gradient-bg mx-auto" />
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="glass-card rounded-xl p-8 text-center transition-all duration-500">
            <div className="text-primary text-2xl mb-4">{"★".repeat(t.rating)}{"☆".repeat(5 - t.rating)}</div>
            <p className="text-foreground/70 text-lg italic mb-6 leading-relaxed">"{t.text}"</p>
            <div className="font-heading text-primary">{t.name}</div>
            <div className="text-foreground/40 text-sm">{t.city}</div>
          </div>

          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`w-2 h-2 rounded-full transition-all ${i === active ? "bg-primary w-6" : "bg-foreground/20"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
