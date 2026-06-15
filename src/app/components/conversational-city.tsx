import { useState, useRef } from "react";
import { Check, ChevronDown, MapPin } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useFranchise } from "../context/FranchiseContext";

export function ConversationalCity() {
  const { data, updateData } = useFranchise();
  const [selectedCity, setSelectedCity] = useState<string>(data.city || "");
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const cities = [
    "Bangalore", "Mumbai", "Delhi", "Pune", "Hyderabad", 
    "Chennai", "Kolkata", "Ahmedabad", "Jaipur", "Lucknow",
    "Kochi", "Indore", "Chandigarh", "Coimbatore", "Other"
  ];

  const handleSelect = (city: string) => {
    setSelectedCity(city);
    updateData('city', city);
    setIsOpen(false);
  };

  return (
    <section 
      ref={ref}
      className="py-6 md:py-8 relative"
      style={{ backgroundColor: '#FFFFFF', borderTop: '1px solid #EEEEEE', borderBottom: '1px solid #EEEEEE' }}
    >
      <div className="max-w-[1400px] mx-auto px-[10px] sm:px-[40px] lg:px-[80px]">
        {/* Heading */}
        <motion.h2 
          className="text-[18px] leading-[24px] text-center mb-5"
          style={{
            fontFamily: "'Lato', sans-serif",
            fontWeight: 500,
            color: '#222222'
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="font-bold">Which city are you exploring?</span>
        </motion.h2>

        <motion.div
          className="flex flex-col items-center justify-center max-w-sm mx-auto w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {/* Dropdown */}
          <div className="relative w-full">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-full px-4 py-2.5 md:py-3 rounded-lg flex items-center justify-between transition-all duration-200"
              style={{
                backgroundColor: '#FAFAFA',
                border: selectedCity ? '1px solid #E71C24' : '1px solid #EEEEEE',
                cursor: 'pointer'
              }}
            >
              <span 
                className="text-[14px] md:text-[15px]"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: selectedCity ? 500 : 400,
                  color: selectedCity ? '#222222' : '#999999'
                }}
              >
                {selectedCity || "Select your city"}
              </span>
              <ChevronDown 
                className="w-4 h-4 transition-transform"
                style={{ 
                  color: '#999999',
                  transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)'
                }} 
              />
            </button>

            {isOpen && (
              <div 
                className="absolute z-20 w-full mt-1 rounded-lg overflow-hidden max-h-52 overflow-y-auto"
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #EEEEEE',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)'
                }}
              >
                {cities.map((city) => (
                  <button
                    key={city}
                    onClick={() => handleSelect(city)}
                    className="w-full px-4 py-2.5 text-left transition-colors flex items-center justify-between"
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontSize: '14px',
                      fontWeight: selectedCity === city ? 600 : 400,
                      color: selectedCity === city ? '#E71C24' : '#222222',
                      backgroundColor: selectedCity === city ? '#FEF7F7' : 'transparent',
                      borderBottom: '1px solid #F8F8F8',
                      border: 'none',
                      borderBottomWidth: '1px',
                      borderBottomStyle: 'solid',
                      borderBottomColor: '#F8F8F8',
                      cursor: 'pointer',
                    }}
                    onMouseEnter={(e) => {
                      if (selectedCity !== city) {
                        e.currentTarget.style.backgroundColor = '#FAFAFA';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (selectedCity !== city) {
                        e.currentTarget.style.backgroundColor = 'transparent';
                      }
                    }}
                  >
                    {city}
                    {selectedCity === city && (
                      <Check className="w-4 h-4" style={{ color: '#E71C24' }} />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Inline acknowledgement */}
          {selectedCity && (
            <motion.div
              initial={{ opacity: 0, y: 10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              transition={{ duration: 0.3 }}
              className="mt-4 text-center w-full"
            >
              <p
                className="text-[16px] sm:text-[18px] leading-[28px]"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 500,
                  color: '#555555'
                }}
              >
                Great choice! Strong demand in {selectedCity}.
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
