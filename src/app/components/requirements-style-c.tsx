import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import { Check, X, ChevronDown, ArrowRight } from "lucide-react";

/**
 * STYLE C — Stacked Checklist with Expandable Detail
 * Clean, single-column layout. Each "for you" trait is a clickable row
 * that expands to reveal deeper context. "NOT for you" is a compact
 * bottom strip with a contrasting visual treatment.
 */

const forYouItems = [
  {
    id: "c1",
    short: "Real industry experience",
    detail: "You have hands-on experience in interior design, architecture, or construction \u2014 you understand the craft and the client.",
  },
  {
    id: "c2",
    short: "Ready to leave the freelance cycle",
    detail: "You're done with the unpredictable feast-or-famine freelance cycle and want a structured, scalable business model.",
  },
  {
    id: "c3",
    short: "Investment-ready (\u20b925L \u2013 \u20b91.5Cr)",
    detail: "You can arrange the capital required to set up a studio. HomeLane provides the brand, systems, and support.",
  },
  {
    id: "c4",
    short: "Team & business mindset",
    detail: "You want to build a real business with a team \u2014 not just take on more solo projects. You think like a business owner.",
  },
  {
    id: "c5",
    short: "Willing to run a local studio",
    detail: "You're ready to be hands-on, running a studio in your city with HomeLane's full brand and operational backing.",
  },
  {
    id: "c6",
    short: "Urgency to act now",
    detail: "You believe the best time to start was yesterday \u2014 the second best is today. You're action-oriented.",
  },
];

const notForYouItems = [
  "Looking for a passive, hands-off investment",
  "Want to operate independently without structure",
  "Not open to training and standard processes",
  "Expect results without sustained effort",
];

export function RequirementsStyleC() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const toggleExpand = (id: string) => {
    setExpanded((prev) => (prev === id ? null : id));
  };

  return (
    <section ref={ref} className="py-16 md:py-24 relative" style={{ backgroundColor: "#FFFFFF" }}>
      {/* Style Label */}
      <div className="max-w-[800px] mx-auto px-5 md:px-10 mb-6">
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full"
          style={{ backgroundColor: "#F0FDF4", border: "1px solid #86EFAC" }}
        >
          <span
            className="text-[13px]"
            style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, color: "#166534", letterSpacing: "0.5px" }}
          >
            STYLE C — Expandable Checklist
          </span>
        </div>
      </div>

      <div className="max-w-[800px] mx-auto px-5 md:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-14"
        >
          <h2
            className="text-[28px] md:text-[40px] lg:text-[46px] leading-[1.15] mb-4"
            style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, color: "#222222" }}
          >
            Are you the right partner?
          </h2>
          <p
            className="text-[16px] md:text-[18px] leading-[1.6] max-w-xl mx-auto"
            style={{ fontFamily: "'Lato', sans-serif", fontWeight: 400, color: "#555555" }}
          >
            Explore each trait below. If most of these describe you, we should talk.
          </p>
        </motion.div>

        {/* FOR YOU — Expandable List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="rounded-[20px] overflow-hidden mb-8"
          style={{ border: "1px solid #EEEEEE", backgroundColor: "#FAFAFA" }}
        >
          {/* Section Header */}
          <div className="px-6 md:px-8 py-5 flex items-center gap-3" style={{ borderBottom: "1px solid #EEEEEE" }}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: "#E6F4EA" }}>
              <Check className="w-4 h-4" style={{ color: "#059669" }} strokeWidth={3} />
            </div>
            <span
              className="text-[14px] tracking-[0.05em] uppercase"
              style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, color: "#059669" }}
            >
              This is for you if…
            </span>
          </div>

          {/* Items */}
          <div>
            {forYouItems.map((item, idx) => {
              const isOpen = expanded === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.25 + idx * 0.06 }}
                  style={{ borderBottom: idx < forYouItems.length - 1 ? "1px solid #F0F0F0" : "none" }}
                >
                  <button
                    onClick={() => toggleExpand(item.id)}
                    className="w-full flex items-center justify-between px-6 md:px-8 py-5 cursor-pointer text-left group"
                    style={{ background: "none", border: "none" }}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className="text-[22px] md:text-[26px] tabular-nums"
                        style={{ fontFamily: "'Lato', sans-serif", fontWeight: 800, color: "#E8E8E8", minWidth: "36px" }}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span
                        className="text-[15px] md:text-[17px] leading-[1.4] group-hover:text-[#222]"
                        style={{
                          fontFamily: "'Lato', sans-serif",
                          fontWeight: isOpen ? 700 : 500,
                          color: isOpen ? "#222222" : "#444444",
                          transition: "all 0.25s ease",
                        }}
                      >
                        {item.short}
                      </span>
                    </div>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <ChevronDown className="w-5 h-5 shrink-0" style={{ color: "#BBBBBB" }} />
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 md:px-8 pb-5 pl-[72px] md:pl-[84px]">
                          <p
                            className="text-[14px] md:text-[15px] leading-[1.6]"
                            style={{ fontFamily: "'Lato', sans-serif", fontWeight: 400, color: "#666666" }}
                          >
                            {item.detail}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* NOT FOR YOU — Compact Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="rounded-[20px] overflow-hidden mb-10"
          style={{ backgroundColor: "#1A1A1A" }}
        >
          {/* Section Header */}
          <div className="px-6 md:px-8 py-5 flex items-center gap-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(231,28,36,0.15)" }}>
              <X className="w-4 h-4" style={{ color: "#E71C24" }} strokeWidth={3} />
            </div>
            <span
              className="text-[14px] tracking-[0.05em] uppercase"
              style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, color: "#E71C24" }}
            >
              This is NOT for you if…
            </span>
          </div>

          <div className="px-6 md:px-8 py-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {notForYouItems.map((item, idx) => (
                <motion.div
                  key={idx}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, y: 8 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.3, delay: 0.6 + idx * 0.07 }}
                >
                  <X className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "rgba(231,28,36,0.5)" }} strokeWidth={2.5} />
                  <span
                    className="text-[14px] leading-[1.5]"
                    style={{ fontFamily: "'Lato', sans-serif", fontWeight: 400, color: "rgba(255,255,255,0.5)" }}
                  >
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.75 }}
        >
          <p
            className="text-[15px] md:text-[16px] mb-5"
            style={{ fontFamily: "'Lato', sans-serif", fontWeight: 400, color: "#555555" }}
          >
            Most of these sound like you?
          </p>
          <button
            className="py-4 px-8 rounded-[8px] inline-flex items-center gap-2 cursor-pointer"
            style={{
              backgroundColor: "#E71C24",
              color: "#FFFFFF",
              fontFamily: "'Lato', sans-serif",
              fontSize: "16px",
              fontWeight: 700,
              border: "none",
              transition: "all 0.3s ease",
            }}
          >
            Start Your Application <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
