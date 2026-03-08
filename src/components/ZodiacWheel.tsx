const zodiacSymbols = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];

const ZodiacWheel = () => {
  return (
    <div className="relative w-64 h-64 md:w-80 md:h-80 animate-spin-slow">
      {/* Outer ring */}
      <div className="absolute inset-0 rounded-full border-2 border-primary/30" />
      <div className="absolute inset-3 rounded-full border border-primary/20" />
      <div className="absolute inset-6 rounded-full border border-primary/10" />
      
      {/* Center */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-16 h-16 rounded-full gold-gradient-bg flex items-center justify-center shadow-lg shadow-primary/30">
          <span className="text-2xl">☉</span>
        </div>
      </div>

      {/* Zodiac symbols */}
      {zodiacSymbols.map((symbol, i) => {
        const angle = (i * 30 - 90) * (Math.PI / 180);
        const radius = 45;
        const x = 50 + radius * Math.cos(angle);
        const y = 50 + radius * Math.sin(angle);
        return (
          <div
            key={i}
            className="absolute text-primary text-xl md:text-2xl font-heading"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              transform: "translate(-50%, -50%)",
              textShadow: "0 0 10px hsl(43 100% 50% / 0.5)",
            }}
          >
            {symbol}
          </div>
        );
      })}

      {/* Connecting lines */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
        {zodiacSymbols.map((_, i) => {
          const a1 = (i * 30 - 90) * (Math.PI / 180);
          const a2 = ((i + 4) * 30 - 90) * (Math.PI / 180);
          const r = 38;
          return (
            <line
              key={i}
              x1={50 + r * Math.cos(a1)}
              y1={50 + r * Math.sin(a1)}
              x2={50 + r * Math.cos(a2)}
              y2={50 + r * Math.sin(a2)}
              stroke="hsl(43 100% 50% / 0.1)"
              strokeWidth="0.3"
            />
          );
        })}
      </svg>
    </div>
  );
};

export default ZodiacWheel;
