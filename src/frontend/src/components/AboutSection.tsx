import { motion } from "motion/react";

const stats = [
  { value: "2019", label: "Founded" },
  { value: "12+", label: "Origins" },
  { value: "47k", label: "Happy Cups" },
];

export default function AboutSection() {
  return (
    <section id="about" className="px-6 md:px-12 py-28 bg-background">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4">
              Our Philosophy
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-6">
              About Us
            </h2>
            <div className="w-12 h-px bg-border mb-8" />
            <p className="text-muted-foreground text-base leading-relaxed mb-5">
              We are passionate about delivering high-quality coffee with a
              luxurious ambiance. Every cup is crafted with perfection.
            </p>
            <p className="text-muted-foreground text-base leading-relaxed">
              From seed to cup, we partner directly with farmers across
              Ethiopia, Colombia, and Guatemala — ensuring every bean meets our
              exacting standards of quality and sustainability.
            </p>

            <motion.a
              href="#contact"
              whileHover={{ x: 6 }}
              transition={{ type: "spring", stiffness: 400 }}
              className="mt-8 inline-flex items-center gap-3 text-sm tracking-widest uppercase text-foreground hover:text-muted-foreground transition-colors duration-200"
            >
              Get in Touch
              <span className="text-lg leading-none">→</span>
            </motion.a>
          </motion.div>

          {/* Stats + visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col gap-6"
          >
            <div className="relative rounded-2xl overflow-hidden border border-border/40 h-56">
              <img
                src="/assets/generated/hero-coffee.dim_1200x800.jpg"
                alt="Cafe interior"
                className="w-full h-full object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-background/80 via-transparent to-transparent" />
            </div>

            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                  className="bg-card rounded-xl p-4 border border-border/40 text-center"
                >
                  <p className="font-display text-2xl font-bold text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-xs tracking-widest uppercase text-muted-foreground mt-1">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
