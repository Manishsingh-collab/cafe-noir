import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import AboutSection from "../components/AboutSection";
import Footer from "../components/Footer";
import HeroSection from "../components/HeroSection";
import MenuSection from "../components/MenuSection";
import Navbar from "../components/Navbar";

export default function CafeNoir() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-background text-foreground font-body overflow-x-hidden"
    >
      <Navbar />
      <motion.div style={{ opacity: heroOpacity }}>
        <HeroSection />
      </motion.div>
      <MenuSection />
      <AboutSection />
      <Footer />
    </div>
  );
}
