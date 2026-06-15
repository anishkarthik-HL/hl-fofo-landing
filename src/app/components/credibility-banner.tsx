import { motion, useInView } from "motion/react";
import { useRef } from "react";

const highlights = [
  { value: "55,000+", label: "Homes delivered" },
  { value: "₹1,400 Cr+", label: "Annual run rate" },
  { value: "80+", label: "Studios across 51 cities" },
  { value: "10-year", label: "Warranty on every product" },
];

export function CredibilityBanner() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      ref={ref}
      className="py-14 md:py-16"
      style={{ backgroundColor: "#1A1A1A" }}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 lg:px-[60px]">
        {/* Top line */}
        <motion.p
          className="text-center text-[13px] md:text-[14px] uppercase tracking-[0.14em] mb-8 md:mb-10"
          style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, color: "#E71C24" }}
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          India's Most Trusted Home Interiors Brand
        </motion.p>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {highlights.map((item, i) => (
            <motion.div
              key={item.value}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
            >
              <div
                className="text-[36px] md:text-[44px] leading-[1] mb-2"
                style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, color: "#FFFFFF" }}
              >
                {item.value}
              </div>
              <p
                className="text-[13px] md:text-[14px] leading-[1.4]"
                style={{ fontFamily: "'Lato', sans-serif", fontWeight: 400, color: "#999999" }}
              >
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom tagline */}
        <motion.p
          className="text-center text-[14px] md:text-[16px] leading-[1.6] mt-8 md:mt-10 max-w-2xl mx-auto"
          style={{ fontFamily: "'Lato', sans-serif", fontWeight: 400, color: "#BBBBBB" }}
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          Backed by Sequoia, Accel, and Pidilite. Built for partners who want to win.
        </motion.p>
      </div>
    </section>
  );
}
