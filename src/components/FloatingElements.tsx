import { useState, useEffect } from "react";

const FloatingElements = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showCookie, setShowCookie] = useState(true);
  const [visitors, setVisitors] = useState(127);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (scrolled / total) * 100 : 0);
      setShowBackToTop(scrolled > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisitors(Math.floor(Math.random() * 120) + 80);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (localStorage.getItem("jd_cookie") === "accepted") setShowCookie(false);
  }, []);

  return (
    <>
      {/* Scroll progress */}
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />

      {/* WhatsApp floating */}
      <a
        href="https://wa.me/917493010189?text=Hello%20Guruji%2C%20I%20want%20astrology%20consultation."
        target="_blank"
        rel="noopener"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full gold-gradient-bg flex items-center justify-center text-2xl shadow-lg shadow-primary/30 pulse-gold hover:scale-110 transition-transform"
        aria-label="WhatsApp"
      >
        💬
      </a>

      {/* Visitor counter */}
      <div className="fixed bottom-6 left-6 z-50 glass-card rounded-full px-4 py-2 text-xs text-foreground/50 gold-border">
        🟢 <span className="text-primary">{visitors}</span> viewing now
      </div>

      {/* Back to top */}
      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-24 right-6 z-50 w-10 h-10 rounded-full bg-secondary border border-primary/20 flex items-center justify-center text-primary hover:bg-secondary/80 transition-all"
          aria-label="Back to top"
        >
          ↑
        </button>
      )}

      {/* Cookie banner */}
      {showCookie && (
        <div className="fixed bottom-0 left-0 right-0 z-[60] bg-secondary/95 backdrop-blur-md border-t border-primary/10 p-4">
          <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-foreground/50 text-xs text-center sm:text-left">
              🍪 We use cookies to enhance your spiritual journey on our website. By continuing, you accept our cookie policy.
            </p>
            <button
              onClick={() => { setShowCookie(false); localStorage.setItem("jd_cookie", "accepted"); }}
              className="px-4 py-1.5 gold-gradient-bg text-primary-foreground rounded-lg text-xs font-heading shrink-0"
            >
              Accept
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default FloatingElements;
