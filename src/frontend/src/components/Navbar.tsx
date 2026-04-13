import { motion } from "motion/react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      data-ocid="nav"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-12 py-5 border-b transition-all duration-300 ${
        scrolled
          ? "border-border/80 bg-background/95 backdrop-blur-md"
          : "border-border/30 bg-transparent"
      }`}
    >
      <a
        href="#home"
        className="font-display text-xl font-bold tracking-widest uppercase text-foreground hover:text-muted-foreground transition-colors duration-200"
      >
        Cafe Noir
      </a>

      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link, i) => (
          <motion.a
            key={link.label}
            href={link.href}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.08, duration: 0.4 }}
            className="text-sm font-body tracking-wide text-muted-foreground hover:text-foreground transition-colors duration-200 relative group"
          >
            {link.label}
            <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-foreground group-hover:w-full transition-all duration-300" />
          </motion.a>
        ))}
      </div>

      {/* Mobile menu button */}
      <button
        type="button"
        className="md:hidden text-muted-foreground hover:text-foreground transition-colors p-2"
        aria-label="Open menu"
      >
        <div className="flex flex-col gap-1.5">
          <span className="block w-5 h-px bg-current" />
          <span className="block w-5 h-px bg-current" />
          <span className="block w-3.5 h-px bg-current" />
        </div>
      </button>
    </motion.nav>
  );
}
