import { useState } from "react";

const zodiacSigns = [
  { sign: "Aries", symbol: "♈", element: "Fire", deity: "Lord Hanuman", deityDesc: "Worship Lord Hanuman for courage, strength, and protection. Chant Hanuman Chalisa on Tuesdays." },
  { sign: "Taurus", symbol: "♉", element: "Earth", deity: "Goddess Lakshmi", deityDesc: "Worship Goddess Lakshmi for prosperity and stability. Offer white flowers on Fridays." },
  { sign: "Gemini", symbol: "♊", element: "Air", deity: "Lord Vishnu", deityDesc: "Worship Lord Vishnu for wisdom and communication. Chant Vishnu Sahasranama on Wednesdays." },
  { sign: "Cancer", symbol: "♋", element: "Water", deity: "Goddess Durga", deityDesc: "Worship Goddess Durga for emotional strength and family protection. Offer jasmine on Mondays." },
  { sign: "Leo", symbol: "♌", element: "Fire", deity: "Lord Surya (Sun God)", deityDesc: "Worship Lord Surya for vitality and leadership. Offer water to the Sun every morning." },
  { sign: "Virgo", symbol: "♍", element: "Earth", deity: "Lord Ganesha", deityDesc: "Worship Lord Ganesha for intellect and obstacle removal. Offer durva grass on Wednesdays." },
  { sign: "Libra", symbol: "♎", element: "Air", deity: "Goddess Saraswati", deityDesc: "Worship Goddess Saraswati for balance, art, and harmony. Offer white lotus on Fridays." },
  { sign: "Scorpio", symbol: "♏", element: "Water", deity: "Lord Shiva", deityDesc: "Worship Lord Shiva for transformation and inner power. Offer Bilva leaves on Mondays." },
  { sign: "Sagittarius", symbol: "♐", element: "Fire", deity: "Lord Brihaspati (Jupiter)", deityDesc: "Worship Lord Brihaspati for knowledge and fortune. Wear yellow and fast on Thursdays." },
  { sign: "Capricorn", symbol: "♑", element: "Earth", deity: "Lord Shani (Saturn)", deityDesc: "Worship Lord Shani for discipline and karma balance. Light a sesame oil lamp on Saturdays." },
  { sign: "Aquarius", symbol: "♒", element: "Air", deity: "Lord Shani & Rahu", deityDesc: "Worship Lord Shani and pray to Rahu for innovation and spiritual growth. Donate on Saturdays." },
  { sign: "Pisces", symbol: "♓", element: "Water", deity: "Lord Vishnu (Matsya Avatar)", deityDesc: "Worship Lord Vishnu's Matsya Avatar for spiritual awakening. Chant Om Namo Narayanaya daily." },
];

const horoscopes = [
  "The stars align for unexpected opportunities. Trust your instincts and take bold steps — the universe is conspiring in your favor today.",
  "A period of financial clarity emerges. Old investments may bear fruit. Be patient with loved ones who seek your guidance.",
  "Communication is your superpower today. Express your feelings openly. A creative project may demand your attention.",
  "Home and family matters take center stage. Nurture your relationships. An elder's blessing will prove invaluable.",
  "Your charisma is at its peak. Leadership opportunities arise. Don't shy away from the spotlight — it's your time to shine.",
  "Focus on health and routine. Small adjustments in daily habits will yield profound results. Mercury favors detailed work.",
  "Partnerships flourish under today's Venus transit. Balance is key. A legal or business matter resolves favorably.",
  "Deep transformation is underway. Let go of what no longer serves you. Hidden truths come to light — embrace them.",
  "Adventure calls! Travel or education-related plans gain momentum. Your philosophical outlook inspires those around you.",
  "Career achievements are highlighted. Recognition is on the horizon. Saturn rewards your discipline and hard work.",
  "Social connections bring joy. A group endeavor proves successful. Your innovative ideas find the right audience.",
  "Spiritual growth intensifies. Meditation and introspection reveal profound insights. Trust the subtle messages of the cosmos.",
];

const DailyHoroscope = () => {
  const dayIndex = new Date().getDay();
  const [activeSign, setActiveSign] = useState(0);

  const getHoroscope = (signIndex: number) => {
    return horoscopes[(signIndex + dayIndex) % horoscopes.length];
  };

  return (
    <section id="horoscope" className="py-20 relative z-10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-primary/60 font-heading tracking-[0.3em] text-xs uppercase mb-2">Daily Wisdom</p>
          <h2 className="text-3xl md:text-4xl font-heading font-bold gold-shimmer mb-4">Today's Horoscope</h2>
          <div className="w-24 h-0.5 gold-gradient-bg mx-auto" />
        </div>

        {/* Zodiac tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {zodiacSigns.map((z, i) => (
            <button
              key={z.sign}
              onClick={() => setActiveSign(i)}
              className={`px-3 py-2 rounded-lg font-heading text-xs transition-all duration-300 ${
                i === activeSign
                  ? "gold-gradient-bg text-primary-foreground shadow-lg shadow-primary/20"
                  : "glass-card text-foreground/50 hover:text-primary"
              }`}
            >
              {z.symbol} {z.sign}
            </button>
          ))}
        </div>

        {/* Active horoscope */}
        <div className="max-w-2xl mx-auto glass-card rounded-xl p-8 text-center">
          <div className="text-6xl mb-4">{zodiacSigns[activeSign].symbol}</div>
          <h3 className="font-heading text-2xl text-primary gold-glow mb-1">{zodiacSigns[activeSign].sign}</h3>
          <p className="text-foreground/40 text-sm mb-6">{zodiacSigns[activeSign].element} Sign</p>
          <p className="text-foreground/70 leading-relaxed italic mb-8">{getHoroscope(activeSign)}</p>

          {/* Deity Worship */}
          <div className="border-t border-primary/20 pt-6">
            <p className="text-primary/60 font-heading tracking-[0.2em] text-xs uppercase mb-2">🙏 Recommended Deity</p>
            <h4 className="font-heading text-lg text-primary gold-glow mb-2">{zodiacSigns[activeSign].deity}</h4>
            <p className="text-foreground/60 text-sm leading-relaxed">{zodiacSigns[activeSign].deityDesc}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DailyHoroscope;
