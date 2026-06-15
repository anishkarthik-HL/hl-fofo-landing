import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import { Check, X, ArrowRight, Zap, ShieldCheck, Ban } from "lucide-react";

/**
 * STYLE B — New-Age Bento Assessment
 * Modern bento grid with glassmorphism, animated gradients,
 * and interactive hover reveals. "NOT for you" uses a contrasting
 * dark strip with strikethrough animation.
 */

const forYouTraits = [
  {
    emoji: "🎨",
    short: "Industry experience",
    detail: "Interior design, architecture, or construction background",
    icon: "craft",
  },
  {
    emoji: "📈",
    short: "Growth mindset",
    detail: "Done with the freelance feast-or-famine cycle",
    icon: "growth",
  },
  {
    emoji: "💰",
    short: "Investment-ready",
    detail: "Can arrange ₹25L – ₹1.5Cr to start",
    icon: "invest",
  },
  {
    emoji: "👥",
    short: "Team builder",
    detail: "Want a real business with a team, not solo projects",
    icon: "team",
  },
  {
    emoji: "🏢",
    short: "Hands-on operator",
    detail: "Ready to run a local studio with HomeLane's backing",
    icon: "operate",
  },
  {
    emoji: "⚡",
    short: "Action-oriented",
    detail: "Believe the best time to start is now",
    icon: "action",
  },
];

const notForYouItems = [
  { text: "Passive, hands-off investment seekers", icon: Ban },
  { text: "Want to run things without any structure", icon: Ban },
  { text: "Not open to training & standard processes", icon: Ban },
  { text: "Expect returns without sustained effort", icon: Ban },
];

export function RequirementsStyleB() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      ref={ref}
      className="py-16 md:py-24 lg:py-28 relative overflow-hidden"
      style={{ backgroundColor: "#FAFAFA" }}
    >
      {/* Subtle mesh gradient background */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div
          className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full blur-[120px]"
          style={{ background: "radial-gradient(circle, rgba(231,28,36,0.08) 0%, transparent 70%)" }}
        />
        <div
          className="absolute bottom-[-15%] left-[-5%] w-[500px] h-[500px] rounded-full blur-[100px]"
          style={{ background: "radial-gradient(circle, rgba(5,150,105,0.06) 0%, transparent 70%)" }}
        />
      </div>

      <div className="max-w-[1280px] mx-auto px-5 md:px-10 lg:px-[60px] relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-14 md:mb-20"
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full"
            style={{
              background: "linear-gradient(135deg, rgba(231,28,36,0.08) 0%, rgba(231,28,36,0.03) 100%)",
              border: "1px solid rgba(231,28,36,0.12)",
              backdropFilter: "blur(8px)",
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <ShieldCheck className="w-4 h-4" style={{ color: "#E71C24" }} />
            <span
              className="text-[12px] md:text-[13px]"
              style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, color: "#E71C24", letterSpacing: "0.5px", textTransform: "uppercase" }}
            >
              Partner Fit Assessment
            </span>
          </motion.div>

          <h2
            className="text-[28px] md:text-[42px] lg:text-[50px] leading-[1.1] mb-5"
            style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, color: "#222222" }}
          >
            Built for a specific
            <br className="hidden md:block" />
            {" "}kind of partner
          </h2>
          <p
            className="text-[16px] md:text-[18px] leading-[1.65] max-w-xl mx-auto"
            style={{ fontFamily: "'Lato', sans-serif", fontWeight: 400, color: "#555555" }}
          >
            We're selective about partnerships — because the right fit creates extraordinary outcomes.
          </p>
        </motion.div>

        {/* === THIS IS FOR YOU — Bento Grid === */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex items-center gap-2.5 mb-6">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #059669 0%, #34D399 100%)" }}
            >
              <Check className="w-4 h-4 text-white" strokeWidth={3} />
            </div>
            <span
              className="text-[14px] tracking-[0.06em] uppercase"
              style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, color: "#059669" }}
            >
              This is for you if…
            </span>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {forYouTraits.map((trait, idx) => (
              <motion.div
                key={idx}
                className="relative group cursor-default rounded-[20px] p-6 md:p-7 overflow-hidden"
                style={{
                  backgroundColor: "#FFFFFF",
                  border: hoveredIdx === idx ? "1px solid rgba(5,150,105,0.3)" : "1px solid #EEEEEE",
                  transition: "border-color 0.3s ease",
                }}
                initial={{ opacity: 0, y: 25 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.3 + idx * 0.07 }}
                whileHover={{
                  y: -6,
                  boxShadow: "0 20px 50px rgba(5,150,105,0.1)",
                }}
                onHoverStart={() => setHoveredIdx(idx)}
                onHoverEnd={() => setHoveredIdx(null)}
              >
                {/* Gradient shimmer on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: "linear-gradient(135deg, rgba(5,150,105,0.03) 0%, rgba(5,150,105,0.01) 50%, transparent 100%)",
                  }}
                />

                {/* Emoji badge */}
                <div className="relative z-10">
                  <motion.div
                    className="text-[32px] md:text-[36px] mb-4 leading-[1]"
                    whileHover={{ scale: 1.15, rotate: [0, -5, 5, 0] }}
                    transition={{ duration: 0.4 }}
                  >
                    {trait.emoji}
                  </motion.div>

                  <h3
                    className="text-[16px] md:text-[18px] leading-[1.3] mb-2"
                    style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, color: "#222222" }}
                  >
                    {trait.short}
                  </h3>

                  <p
                    className="text-[13px] md:text-[14px] leading-[1.55]"
                    style={{ fontFamily: "'Lato', sans-serif", fontWeight: 400, color: "#777777" }}
                  >
                    {trait.detail}
                  </p>
                </div>

                {/* Bottom accent line */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-[3px]"
                  style={{ background: "linear-gradient(90deg, #059669, #34D399)", transformOrigin: "left" }}
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.4 }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* === THIS IS NOT FOR YOU — Dark Contrast Strip === */}
        <motion.div
          className="rounded-[20px] overflow-hidden"
          style={{ backgroundColor: "#111111" }}
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.65 }}
        >
          {/* Inner gradient mesh */}
          <div className="absolute inset-0 pointer-events-none opacity-30">
            <div
              className="absolute top-0 right-0 w-[300px] h-[200px] rounded-full blur-[80px]"
              style={{ background: "radial-gradient(circle, rgba(231,28,36,0.15) 0%, transparent 70%)" }}
            />
          </div>

          <div className="relative px-6 md:px-10 py-8 md:py-10">
            {/* Header Row */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6 md:mb-8">
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #E71C24 0%, #FF4D4D 100%)" }}
                >
                  <X className="w-4 h-4 text-white" strokeWidth={3} />
                </div>
                <span
                  className="text-[14px] tracking-[0.06em] uppercase"
                  style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, color: "#E71C24" }}
                >
                  This is NOT for you if…
                </span>
              </div>
              <div
                className="hidden md:block text-[13px]"
                style={{ fontFamily: "'Lato', sans-serif", fontWeight: 400, color: "rgba(255,255,255,0.3)" }}
              >
                Being upfront saves everyone's time
              </div>
            </div>

            {/* Items — 2x2 on desktop, stacked on mobile */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
              {notForYouItems.map((item, idx) => (
                <motion.div
                  key={idx}
                  className="flex items-start gap-3.5 p-4 md:p-5 rounded-[14px]"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.35, delay: 0.75 + idx * 0.07 }}
                  whileHover={{
                    backgroundColor: "rgba(231,28,36,0.06)",
                    borderColor: "rgba(231,28,36,0.15)",
                  }}
                >
                  <div
                    className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                    style={{ backgroundColor: "rgba(231,28,36,0.12)" }}
                  >
                    <X className="w-3.5 h-3.5" style={{ color: "#FF6B6B" }} strokeWidth={2.5} />
                  </div>
                  <span
                    className="text-[14px] md:text-[15px] leading-[1.5]"
                    style={{ fontFamily: "'Lato', sans-serif", fontWeight: 400, color: "rgba(255,255,255,0.55)" }}
                  >
                    {item.text}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Bottom CTA Bar */}
            <motion.div
              className="mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
              style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 1 }}
            >
              <p
                className="text-[14px] md:text-[15px]"
                style={{ fontFamily: "'Lato', sans-serif", fontWeight: 400, color: "rgba(255,255,255,0.4)" }}
              >
                If the green list sounds like you — let's talk.
              </p>
              <button
                className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] cursor-pointer group shrink-0"
                style={{
                  background: "linear-gradient(135deg, #E71C24 0%, #FF4D4D 100%)",
                  color: "#FFFFFF",
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "14px",
                  fontWeight: 700,
                  border: "none",
                  boxShadow: "0 8px 24px rgba(231,28,36,0.3)",
                  transition: "all 0.3s ease",
                }}
              >
                Apply Now
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
