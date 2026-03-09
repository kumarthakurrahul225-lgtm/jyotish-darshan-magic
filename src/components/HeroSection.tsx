import { Button } from "@/components/ui/button";
import ZodiacWheel from "./ZodiacWheel";

const HeroSection = ({ onOpenLogin }: { onOpenLogin: () => void }) => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-12 relative z-10">
        <div className="flex-1 text-center lg:text-left">
          <p className="text-primary/80 font-heading tracking-[0.3em] text-sm mb-4 uppercase">✦ Vedic Astrology ✦</p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-heading font-bold gold-shimmer leading-tight mb-6">
            Jyotish Darshan
          </h1>
          <p className="text-xl md:text-2xl text-foreground/60 font-body italic mb-2">
            "Jahan Sitare Baat Karte Hain"
          </p>
          <p className="text-foreground/50 mb-8 max-w-lg mx-auto lg:mx-0">
            Unlock the ancient wisdom of Vedic astrology. Get personalized readings Unlock the ancient wisdom of Vedic astrology. Get personalized readings from Nitish Kumar — guiding lives through the language of stars for over 15 years. — guiding lives through the language of stars for over 15 years.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button variant="gold" size="lg" onClick={onOpenLogin}>
              🔮 Book Consultation
            </Button>
            <Button variant="goldOutline" size="lg" onClick={() => document.getElementById("horoscope")?.scrollIntoView({ behavior: "smooth" })}>
              ✨ Free Horoscope
            </Button>
          </div>
        </div>
        <div className="flex-shrink-0 animate-float">
          <ZodiacWheel />
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
