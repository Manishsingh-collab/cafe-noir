import { motion } from "motion/react";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer
      id="contact"
      className="border-t border-border/40 bg-[oklch(0.07_0_0)] px-6 md:px-12 py-14"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-12">
          {/* Brand */}
          <div className="max-w-xs">
            <h3 className="font-display text-xl font-bold tracking-widest uppercase text-foreground mb-3">
              Cafe Noir
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Premium handcrafted coffee. Every cup is a ritual.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-3">
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground/60 mb-1">
              Navigate
            </p>
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground/60 mb-1">
              Find Us
            </p>
            <p className="text-sm text-muted-foreground">
              12 Noir Lane, The Quarter
            </p>
            <p className="text-sm text-muted-foreground">hello@cafenoir.co</p>
            <p className="text-sm text-muted-foreground">Mon–Fri 7am – 9pm</p>
          </div>
        </div>

        <div className="border-t border-border/30 pt-8 flex flex-col md:flex-row items-center justify-between gap-3">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs text-muted-foreground/60"
          >
            © {year} Cafe Noir. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-muted-foreground transition-colors duration-200"
            >
              caffeine.ai
            </a>
          </motion.p>
          <p className="text-xs text-muted-foreground/40 tracking-widest uppercase">
            Premium Coffee Experience
          </p>
        </div>
      </div>
    </footer>
  );
}
