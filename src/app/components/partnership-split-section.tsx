import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Building2, Users, Check } from "lucide-react";

const homelaneBrings = [
  "The brand customers already know and trust",
  "SpaceCraft, the design and pricing software your team will use every day",
  "Four factories that manufacture and deliver in 45 days",
  "A 10-year warranty on every product",
  "Onboarding, training, and marketing support from our central team",
  "A toll-free number, a store microsite, and the full digital ecosystem",
];

const youBring = [
  "The studio space in your city, set up to our specifications",
  "A small team — typically one business development lead, two product consultants handling design and sales, and you",
  "Day-to-day operations, customer relationships, and project oversight",
  "Local marketing and community outreach in your city",
  "The hustle, the local network, and the love of the craft",
];

interface ColumnProps {
  eyebrow: string;
  heading: string;
  items: string[];
  accentColor: string;
  icon: typeof Building2;
  index: number;
  isInView: boolean;
}

function Column({ eyebrow, heading, items, accentColor, icon: Icon, index, isInView }: ColumnProps) {
  return (
    <motion.div
      className="h-full p-6 md:p-8 lg:p-10 rounded-2xl"
      style={{
        backgroundColor: "#FFFFFF",
        border: "1px solid #EEEEEE",
        boxShadow: "0 2px 12px rgba(0, 0, 0, 0.04)",
      }}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 + index * 0.15 }}
    >
      <div
        className="inline-flex items-center justify-center w-12 h-12 rounded-xl mb-5"
        style={{ backgroundColor: `${accentColor}12` }}
      >
        <Icon className="w-6 h-6" style={{ color: accentColor }} />
      </div>

      <span
        className="block text-[13px] leading-[20px] uppercase tracking-[0.12em] mb-2"
        style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, color: accentColor }}
      >
        {eyebrow}
      </span>

      <h3
        className="text-[22px] md:text-[26px] leading-[1.25] mb-6"
        style={{ fontFamily: "'Lato', sans-serif", fontWeight: 600, color: "#222222" }}
      >
        {heading}
      </h3>

      <ul className="space-y-4">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-3">
            <span
              className="flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full mt-0.5"
              style={{ backgroundColor: `${accentColor}15` }}
            >
              <Check className="w-3 h-3" style={{ color: accentColor }} strokeWidth={3} />
            </span>
            <span
              className="text-[15px] md:text-[16px] leading-[1.55]"
              style={{ fontFamily: "'Lato', sans-serif", fontWeight: 400, color: "#444444" }}
            >
              {item}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export function PartnershipSplitSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-16 md:py-20 lg:py-[100px]" style={{ backgroundColor: "#FAFAFA" }}>
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 lg:px-[60px]">
        {/* Header */}
        <motion.div
          className="text-center mb-10 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2
            className="text-[28px] md:text-[36px] lg:text-[42px] leading-[1.2] mb-4"
            style={{ fontFamily: "'Lato', sans-serif", fontWeight: 600, color: "#222222" }}
          >
            A partnership, split clearly down the middle
          </h2>
          <p
            className="text-[15px] md:text-[18px] leading-[24px] md:leading-[28px] max-w-2xl mx-auto"
            style={{ fontFamily: "'Lato', sans-serif", fontWeight: 400, color: "#555555" }}
          >
            We bring the brand and the backbone. You bring the studio and the local hustle. Here's exactly who does what.
          </p>
        </motion.div>

        {/* Two Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          <Column
            eyebrow="HomeLane brings"
            heading="The brand, the systems, the backbone."
            items={homelaneBrings}
            accentColor="#E71C24"
            icon={Building2}
            index={0}
            isInView={isInView}
          />
          <Column
            eyebrow="You bring"
            heading="The studio, the team, the local hustle."
            items={youBring}
            accentColor="#4A90E2"
            icon={Users}
            index={1}
            isInView={isInView}
          />
        </div>
      </div>
    </section>
  );
}
