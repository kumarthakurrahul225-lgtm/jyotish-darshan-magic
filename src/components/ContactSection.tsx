const ContactSection = () => {
  return (
    <section id="contact" className="py-20 relative z-10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-primary/60 font-heading tracking-[0.3em] text-xs uppercase mb-2">Contact</p>
          <h2 className="text-3xl md:text-4xl font-heading font-bold gold-shimmer mb-4">Connect With Us</h2>
          <div className="w-24 h-0.5 gold-gradient-bg mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
          <a href="mailto:er.nks8@gmail.com" className="glass-card rounded-xl p-6 text-center transition-all duration-300 hover:border-primary/40 block">
            <div className="text-3xl mb-3">📧</div>
            <div className="font-heading text-sm text-primary mb-1">Email</div>
            <div className="text-foreground/50 text-sm">er.nks8@gmail.com</div>
          </a>
          <a href="https://wa.me/917493010189" target="_blank" rel="noopener" className="glass-card rounded-xl p-6 text-center transition-all duration-300 hover:border-primary/40 block">
            <div className="text-3xl mb-3">📱</div>
            <div className="font-heading text-sm text-primary mb-1">WhatsApp</div>
            <div className="text-foreground/50 text-sm">+91-7493010189</div>
          </a>
          <a href="tel:+917493010189" className="glass-card rounded-xl p-6 text-center transition-all duration-300 hover:border-primary/40 block">
            <div className="text-3xl mb-3">📞</div>
            <div className="font-heading text-sm text-primary mb-1">Call</div>
            <div className="text-foreground/50 text-sm">+91-7493010189</div>
          </a>
        </div>

        <div className="max-w-4xl mx-auto rounded-xl overflow-hidden gold-border">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.5!2d80.94!3d26.85!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDUxJzAwLjAiTiA4MMKwNTYnMjQuMCJF!5e0!3m2!1sen!2sin!4v1"
            width="100%"
            height="300"
            style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.8) contrast(1.2)" }}
            allowFullScreen
            loading="lazy"
            title="Location"
          />
        </div>
      </div>

      {/* Footer */}
      <div className="mt-20 border-t border-primary/10 pt-8 text-center">
        <p className="text-foreground/30 text-sm font-body">
          © 2026 Jyotish Darshan. All rights reserved. | Crafted with ✦ cosmic energy
        </p>
      </div>
    </section>
  );
};

export default ContactSection;
