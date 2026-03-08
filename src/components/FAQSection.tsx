import { useState } from "react";

const faqs = [
  { q: "Is astrology accurate?", a: "Vedic astrology has been practiced for over 5,000 years and is based on precise astronomical calculations. While no system can guarantee 100% accuracy, our track record of 98% client satisfaction speaks for itself. The accuracy depends on the precision of birth details provided." },
  { q: "How long does a reading take?", a: "A detailed consultation typically takes 30-45 minutes. The written report is delivered within 24 hours of the session. Prashna Kundali (urgent queries) are answered within 2-4 hours." },
  { q: "What details do I need to provide?", a: "For an accurate reading, we need your full name, exact date of birth, time of birth (as precise as possible), and city/place of birth. For marriage compatibility, we need these details for both individuals." },
  { q: "Can I consult online?", a: "Absolutely! We offer consultations via WhatsApp video call, phone call, or written report. Most of our clients worldwide prefer online consultations. The cosmic energies transcend physical boundaries." },
  { q: "What payment methods do you accept?", a: "We accept UPI (Google Pay, PhonePe, Paytm), bank transfer, and international payments via PayPal. Payment details are shared on WhatsApp after booking confirmation." },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 relative z-10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-primary/60 font-heading tracking-[0.3em] text-xs uppercase mb-2">FAQ</p>
          <h2 className="text-3xl md:text-4xl font-heading font-bold gold-shimmer mb-4">Common Questions</h2>
          <div className="w-24 h-0.5 gold-gradient-bg mx-auto" />
        </div>

        <div className="max-w-2xl mx-auto space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="glass-card rounded-xl overflow-hidden transition-all duration-300">
              <button
                className="w-full text-left p-5 flex items-center justify-between"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="font-heading text-sm text-primary">{f.q}</span>
                <span className="text-primary text-xl ml-4 transition-transform duration-300" style={{ transform: openIndex === i ? "rotate(45deg)" : "rotate(0)" }}>+</span>
              </button>
              <div
                className="overflow-hidden transition-all duration-300"
                style={{ maxHeight: openIndex === i ? "300px" : "0", opacity: openIndex === i ? 1 : 0 }}
              >
                <p className="px-5 pb-5 text-foreground/50 text-sm leading-relaxed">{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
