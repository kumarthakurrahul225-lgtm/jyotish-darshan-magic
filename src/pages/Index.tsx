import { useState } from "react";
import Starfield from "@/components/Starfield";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import HowItWorks from "@/components/HowItWorks";
import DailyHoroscope from "@/components/DailyHoroscope";
import KundaliTool from "@/components/KundaliTool";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import LoginModal from "@/components/LoginModal";
import FloatingElements from "@/components/FloatingElements";

const Index = () => {
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden" style={{ scrollBehavior: "smooth" }}>
      <Starfield />
      <Navbar onOpenLogin={() => setLoginOpen(true)} />
      <HeroSection onOpenLogin={() => setLoginOpen(true)} />
      <AboutSection />
      <ServicesSection onOpenLogin={() => setLoginOpen(true)} />
      <HowItWorks />
      <DailyHoroscope />
      <KundaliTool />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
      <FloatingElements />
    </div>
  );
};

export default Index;
