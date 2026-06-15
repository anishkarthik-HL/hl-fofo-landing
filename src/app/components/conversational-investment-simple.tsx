import { useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import { useFranchise } from "../context/FranchiseContext";

const investmentRanges = [
  { id: "20-35", label: "₹20L–₹35L" },
  { id: "35-50", label: "₹35L–₹50L" },
  { id: "50-75", label: "₹50L–₹75L" },
  { id: "75+", label: "₹75L–₹1Cr+" },
];

const acknowledgements: Record<string, string> = {
  "20-35": "Excellent! This investment range aligns well with our FOFO model.",
  "35-50": "Perfect! You can explore both FOFO and FOCO partnership models.",
  "50-75": "Great! This opens up premium location opportunities for you.",
  "75+": "Wonderful! You qualify for our multi-studio network model.",
};

export function ConversationalInvestmentSimple() {
  const { data, updateData } = useFranchise();
  const [selectedInvestment, setSelectedInvestment] = useState<string>(data.investment || "");
  const [hoveredInvestment, setHoveredInvestment] = useState<string | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const handleSelect = (investmentId: string) => {
    setSelectedInvestment(investmentId);
    updateData('investment', investmentId);
  };

  return (
    <section 
      ref={ref}
      className="py-6 md:py-8 relative"
      style={{ backgroundColor: '#FAFAFA', borderTop: '1px solid #EEEEEE', borderBottom: '1px solid #EEEEEE' }}
    >
      <div className="max-w-[1400px] mx-auto px-[10px] sm:px-[40px] lg:px-[80px]">
        {/* Heading */}
        <motion.h2 
          className="text-[18px] leading-[24px] text-center mb-6"
          style={{
            fontFamily: "'Lato', sans-serif",
            fontWeight: 500,
            color: '#222222'
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="font-bold">How much investment are you comfortable with?</span>
        </motion.h2>

        {/* Pills Container - Single line on desktop, 2-column grid on mobile */}
        <motion.div 
          className="grid grid-cols-2 lg:flex lg:flex-nowrap lg:justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {investmentRanges.map((range, index) => (
            <motion.button
              key={range.id}
              onClick={() => handleSelect(range.id)}
              onMouseEnter={() => setHoveredInvestment(range.id)}
              onMouseLeave={() => setHoveredInvestment(null)}
              className="relative px-4 sm:px-6 lg:px-7 py-3.5 rounded-full transition-all duration-300 ease-in-out whitespace-nowrap"
              style={{
                backgroundColor: selectedInvestment === range.id ? '#E71C24' : '#FFFFFF',
                color: selectedInvestment === range.id ? '#FFFFFF' : '#222222',
                border: selectedInvestment === range.id ? 'none' : '1px solid #DDDDDD',
                fontFamily: "'Lato', sans-serif",
                fontSize: '14px',
                fontWeight: selectedInvestment === range.id ? 600 : 500,
                cursor: 'pointer',
                boxShadow: hoveredInvestment === range.id || selectedInvestment === range.id
                  ? '0 8px 24px rgba(0, 0, 0, 0.12)'
                  : '0 2px 8px rgba(0, 0, 0, 0.06)',
              }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
              whileHover={{ 
                scale: 1.05,
                y: -2,
                transition: { duration: 0.2 }
              }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Hover darkening effect for non-selected pills */}
              {hoveredInvestment === range.id && selectedInvestment !== range.id && (
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{ backgroundColor: 'rgba(0, 0, 0, 0.03)' }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                />
              )}
              
              <span className="relative z-10">
                {range.label}
              </span>
            </motion.button>
          ))}
        </motion.div>

        {/* Acknowledgement Message */}
        {selectedInvestment && (
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <motion.p 
              className="text-[16px] sm:text-[18px] leading-[28px] max-w-[600px] mx-auto px-4"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontWeight: 500,
                color: '#555555'
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              {acknowledgements[selectedInvestment]}
            </motion.p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
