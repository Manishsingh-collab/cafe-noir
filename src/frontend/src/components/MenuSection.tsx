import { motion } from "motion/react";

const menuItems = [
  {
    name: "Espresso",
    description:
      "Rich flavor with a premium experience. Single-origin beans, perfectly extracted.",
    price: "$5.00",
    image: "/assets/generated/espresso-card.dim_600x400.jpg",
    detail: "Double shot · 2oz",
  },
  {
    name: "Cappuccino",
    description:
      "Rich flavor with a premium experience. Silky microfoam crown.",
    price: "$6.50",
    image: "/assets/generated/cappuccino-card.dim_600x400.jpg",
    detail: "6oz · Whole milk",
  },
  {
    name: "Cold Brew",
    description:
      "Rich flavor with a premium experience. Steeped 18 hours, served over ice.",
    price: "$7.00",
    image: "/assets/generated/cold-brew-card.dim_600x400.jpg",
    detail: "12oz · Nitro option",
  },
];

export default function MenuSection() {
  return (
    <section id="menu" className="px-6 md:px-12 py-24 bg-[oklch(0.07_0_0)]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4">
            Crafted with Precision
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            Our Signature
          </h2>
          <div className="mt-5 mx-auto w-12 h-px bg-border" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {menuItems.map((item, i) => (
            <motion.div
              key={item.name}
              data-ocid={`menu-card-${item.name.toLowerCase().replace(" ", "-")}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              whileHover={{ scale: 1.03, y: -4 }}
              className="group bg-card rounded-2xl overflow-hidden shadow-lg border border-border/40 hover:border-border/80 transition-colors duration-300 cursor-pointer"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-48">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                <span className="absolute bottom-3 right-3 text-xs tracking-widest uppercase text-muted-foreground bg-background/60 backdrop-blur-sm px-2 py-1 rounded-full">
                  {item.detail}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-display text-xl font-bold text-foreground">
                    {item.name}
                  </h3>
                  <span className="font-display font-semibold text-foreground/70 text-sm mt-0.5">
                    {item.price}
                  </span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>

                <motion.button
                  whileHover={{ x: 4 }}
                  transition={{ type: "spring", stiffness: 400 }}
                  className="mt-4 text-xs tracking-widest uppercase text-foreground/60 hover:text-foreground transition-colors duration-200 flex items-center gap-2"
                  aria-label={`Order ${item.name}`}
                >
                  Add to Order
                  <span className="text-base leading-none">→</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="#contact"
            className="text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors duration-200 border-b border-muted-foreground/30 hover:border-foreground pb-0.5"
          >
            View Full Menu
          </a>
        </motion.div>
      </div>
    </section>
  );
}
