import { useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import { useFranchise } from "../context/FranchiseContext";

interface ProfileSelectionProps {
  onSelection?: (profile: string) => void;
}

const profiles = [
  { id: "designer", label: "Interior Designer" },
  { id: "architect", label: "Architect" },
  { id: "contractor", label: "Contractor" },
  { id: "business-owner", label: "Business Owner" },
  { id: "investor", label: "Investor" },
  { id: "exploring", label: "Exploring Opportunities" },
];

const acknowledgements: Record<string, string> = {
  designer: "Great! Many of our successful partners started as designers.",
  architect: "Excellent! Your spatial planning expertise will be invaluable.",
  contractor: "Perfect! Your execution experience is a great foundation.",
  "business-owner": "Wonderful! Your business acumen will help you scale quickly.",
  investor: "Great to connect! Our model offers strong ROI potential.",
  exploring: "Welcome! We'll walk you through everything you need to know.",
};

export function ProfileSelectionSection({ onSelection }: ProfileSelectionProps) {
  const { data, updateData } = useFranchise();
  const [selectedProfile, setSelectedProfile] = useState<string>(data.profile || "");
  const [hoveredProfile, setHoveredProfile] = useState<string | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const handleSelect = (profileId: string) => {
    setSelectedProfile(profileId);
    updateData('profile', profileId);
    onSelection?.(profileId);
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
        ><span className="font-bold">What best describes you?</span></motion.h2>

        {/* Pills Container - Single line on desktop, 2-column grid on mobile */}
        <motion.div 
          className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-nowrap lg:justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {profiles.map((profile, index) => (
            <motion.button
              key={profile.id}
              onClick={() => handleSelect(profile.id)}
              onMouseEnter={() => setHoveredProfile(profile.id)}
              onMouseLeave={() => setHoveredProfile(null)}
              className="relative px-4 sm:px-6 lg:px-7 py-3.5 rounded-full transition-all duration-300 ease-in-out whitespace-nowrap"
              style={{
                backgroundColor: selectedProfile === profile.id ? '#E71C24' : '#FFFFFF',
                color: selectedProfile === profile.id ? '#FFFFFF' : '#222222',
                border: selectedProfile === profile.id ? 'none' : '1px solid #DDDDDD',
                fontFamily: "'Lato', sans-serif",
                fontSize: '14px',
                fontWeight: selectedProfile === profile.id ? 600 : 500,
                cursor: 'pointer',
                boxShadow: hoveredProfile === profile.id || selectedProfile === profile.id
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
              {hoveredProfile === profile.id && selectedProfile !== profile.id && (
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{ backgroundColor: 'rgba(0, 0, 0, 0.03)' }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                />
              )}
              
              <span className="relative z-10">
                {profile.label}
              </span>
            </motion.button>
          ))}
        </motion.div>

        {/* Acknowledgement Message */}
        {selectedProfile && (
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
              {acknowledgements[selectedProfile]}
            </motion.p>
          </motion.div>
        )}
      </div>
    </section>
  );
}