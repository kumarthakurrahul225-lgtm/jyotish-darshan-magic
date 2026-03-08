const steps = [
  { num: "01", icon: "📝", title: "Fill the Form", desc: "Share your details — name, date of birth, time, and city." },
  { num: "02", icon: "📱", title: "WhatsApp Confirmation", desc: "Receive instant confirmation and payment details on WhatsApp." },
  { num: "03", icon: "🌟", title: "Personalized Reading", desc: "Get your detailed Vedic astrology reading within 24 hours." },
];

const HowItWorks = () => {
  return (
    <section className="py-20 relative z-10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-primary/60 font-heading tracking-[0.3em] text-xs uppercase mb-2">Process</p>
          <h2 className="text-3xl md:text-4xl font-heading font-bold gold-shimmer mb-4">How It Works</h2>
          <div className="w-24 h-0.5 gold-gradient-bg mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((s, i) => (
            <div key={s.num} className="text-center relative">
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-px bg-gradient-to-r from-primary/30 to-transparent" />
              )}
              <div className="text-5xl mb-4">{s.icon}</div>
              <div className="text-primary/30 font-heading text-5xl font-bold absolute -top-2 left-1/2 -translate-x-1/2 -z-10">{s.num}</div>
              <h3 className="font-heading text-lg text-primary mb-2">{s.title}</h3>
              <p className="text-foreground/50 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
