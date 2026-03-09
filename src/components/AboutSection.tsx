const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "10,000+", label: "Consultations" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "50+", label: "Countries Served" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 relative z-10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-primary/60 font-heading tracking-[0.3em] text-xs uppercase mb-2">About</p>
          <h2 className="text-3xl md:text-4xl font-heading font-bold gold-shimmer mb-4"><h2 className="text-3xl md:text-4xl font-heading font-bold gold-shimmer mb-4">Nitish Kumar</h2></h2>
          <div className="w-24 h-0.5 gold-gradient-bg mx-auto mb-8" />
        </div>

        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-foreground/70 leading-relaxed text-lg mb-6">
            With over 15 years of deep study in Vedic Astrology, Numerology, and Vastu Shastra, With over 15 years of deep study in Vedic Astrology, Numerology, and Vastu Shastra, Nitish Kumar has guided thousands of individuals toward clarity, prosperity, and inner peace. Trained under renowned Jyotish scholars from Varanasi, he brings authentic traditional wisdom combined with a compassionate modern approach. thousands of individuals toward clarity, prosperity, and inner peace. Trained under renowned Jyotish scholars from Varanasi, he brings authentic traditional wisdom combined with a compassionate modern approach.
          </p>
          <p className="text-foreground/50 leading-relaxed">
            Every consultation is a sacred conversation with the cosmos — revealing the hidden patterns of your destiny and empowering you to make aligned decisions in love, career, health, and spiritual growth.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="glass-card rounded-xl p-6 text-center transition-all duration-300">
              <div className="text-3xl md:text-4xl font-heading font-bold text-primary gold-glow mb-2">{s.value}</div>
              <div className="text-sm text-foreground/50">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
