import { Button } from "@/components/ui/button";
import ZodiacWheel from "./ZodiacWheel";

const planets = ["🪐", "🌙", "☀️", "⭐", "💫"];
const zodiacGlyphs = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];

const HeroSection = ({ onOpenLogin }: { onOpenLogin: () => void }) => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Cosmic background layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-[hsl(var(--cosmos))] via-[hsl(230,30%,10%)] to-[hsl(var(--cosmos))]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(43,100%,50%,0.05)_0%,transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,hsl(348,80%,50%,0.04)_0%,transparent_50%)]" />

      {/* Floating zodiac glyphs */}
      {zodiacGlyphs.map((g, i) => (
        <span
          key={`z-${i}`}
          className="absolute text-primary/[0.07] font-heading select-none pointer-events-none"
          style={{
            fontSize: `${Math.random() * 40 + 30}px`,
            left: `${(i / 12) * 100}%`,
            top: `${Math.random() * 80 + 10}%`,
            animationDelay: `${i * 0.5}s`,
            animation: `float ${6 + i % 3 * 2}s ease-in-out infinite`,
          }}
        >
          {g}
        </span>
      ))}

      {/* Floating planets */}
      {planets.map((p, i) => (
        <span
          key={`p-${i}`}
          className="absolute select-none pointer-events-none opacity-20"
          style={{
            fontSize: `${Math.random() * 24 + 18}px`,
            right: `${10 + i * 15}%`,
            top: `${15 + i * 16}%`,
            animation: `float ${7 + i}s ease-in-out infinite`,
            animationDelay: `${i * 0.8}s`,
          }}
        >
          {p}
        </span>
      ))}

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/5 blur-[100px] animate-pulse" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-accent/5 blur-[120px] animate-pulse" />

      {/* Content */}
      <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-12 relative z-10">
        <div className="flex-1 text-center lg:text-left">
          <p className="text-primary/80 font-heading tracking-[0.3em] text-xs sm:text-sm mb-4 uppercase">
            ✦ Vedic Astrology & Kundali ✦
          </p>

          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold gold-shimmer leading-tight mb-6">
            Discover Your Destiny with Vedic Astrology
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-foreground/60 font-body mb-8 max-w-2xl mx-auto lg:mx-0">
            Accurate Kundali Analysis, Love Solutions and Life Guidance
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button variant="gold" size="lg" onClick={onOpenLogin} className="text-base px-8 py-6 pulse-gold">
              🔮 Get Your Kundali
            </Button>
            <Button
              variant="goldOutline"
              size="lg"
              className="text-base px-8 py-6"
              onClick={() => window.open("https://wa.me/917493010189?text=Namaste!%20I%20want%20to%20know%20about%20consultation.", "_blank")}
            >
              📱 Talk on WhatsApp
            </Button>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-6 mt-10 justify-center lg:justify-start text-foreground/40 text-xs font-body">
            <span>⭐ 15+ Years Experience</span>
            <span>🔒 100% Confidential</span>
            <span>📞 24/7 Support</span>
          </div>
        </div>

        <div className="flex-shrink-0 relative">
          {/* Glow behind wheel */}
          <div className="absolute inset-0 rounded-full bg-primary/10 blur-[60px] scale-110" />
          <div className="animate-float relative">
            <ZodiacWheel />
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
