import { useState, useRef } from "react";
import { Check, Sparkles } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useFranchise } from "../context/FranchiseContext";

interface ConversationalQuestionProps {
  question: string;
  options: Array<{ id: string; label: string; icon?: string }>;
  acknowledgements: Record<string, string>;
}

export function ConversationalQuestion({
  question,
  options,
  acknowledgements,
}: ConversationalQuestionProps) {
  const { data, updateData } = useFranchise();
  const [selectedOption, setSelectedOption] = useState<string>(data.profile || "");
  const [hoveredOption, setHoveredOption] = useState<string | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handleSelect = (optionId: string) => {
    setSelectedOption(optionId);
    updateData('profile', optionId);
  };

  return (
    <section 
      ref={ref}
      className="py-[120px] relative overflow-hidden"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      {/* Subtle Background Effect */}
      <div className="absolute inset-0 opacity-30">
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(231, 28, 36, 0.05), transparent 70%)',
          }}
        />
      </div>

      <div className="max-w-[1200px] mx-auto px-[60px] relative z-10">
        <motion.div 
          className="bg-white rounded-3xl p-12 lg:p-20"
          style={{ 
            border: '1px solid rgba(221, 221, 221, 0.5)',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.08)'
          }}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="space-y-16">
            {/* Question Header */}
            <div className="text-center space-y-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full"
                style={{
                  backgroundColor: '#FEF7F7',
                  border: '1px solid rgba(231, 28, 36, 0.2)'
                }}
              >
                <Sparkles className="w-4 h-4" style={{ color: '#E71C24' }} />
                <span 
                  className="text-[14px]"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 600,
                    color: '#E71C24'
                  }}
                >
                  Let's personalize your experience
                </span>
              </motion.div>

              <motion.h3 
                className="text-[36px] lg:text-[42px] leading-[1.2] max-w-3xl mx-auto"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 600,
                  color: '#222222'
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                {question}
              </motion.h3>
            </div>

            {/* Options Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {options.map((option, index) => (
                <motion.button
                  key={option.id}
                  onClick={() => handleSelect(option.id)}
                  onHoverStart={() => setHoveredOption(option.id)}
                  onHoverEnd={() => setHoveredOption(null)}
                  className="relative p-8 rounded-2xl transition-all duration-300 text-left"
                  style={{
                    backgroundColor: selectedOption === option.id ? '#FEF7F7' : '#FFFFFF',
                    border: selectedOption === option.id 
                      ? '2px solid #E71C24' 
                      : '1px solid #DDDDDD',
                    cursor: 'pointer',
                    boxShadow: hoveredOption === option.id || selectedOption === option.id
                      ? '0 12px 32px rgba(231, 28, 36, 0.12)'
                      : '0 2px 8px rgba(0, 0, 0, 0.04)'
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.05 }}
                  whileHover={{ 
                    y: -6,
                    transition: { duration: 0.2 }
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Background Glow */}
                  {(hoveredOption === option.id || selectedOption === option.id) && (
                    <motion.div
                      className="absolute inset-0 rounded-2xl"
                      style={{
                        background: 'radial-gradient(circle at top left, rgba(231, 28, 36, 0.05), transparent)',
                      }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}

                  <div className="relative space-y-4">
                    {/* Option Icon/Emoji */}
                    {option.icon && (
                      <motion.div 
                        className="text-5xl"
                        animate={hoveredOption === option.id || selectedOption === option.id ? {
                          scale: [1, 1.1, 1],
                          rotate: [0, -5, 5, 0]
                        } : {}}
                        transition={{ duration: 0.5 }}
                      >
                        {option.icon}
                      </motion.div>
                    )}
                    
                    {/* Option Label */}
                    <div 
                      className="text-[18px] leading-[26px]"
                      style={{
                        fontFamily: "'Lato', sans-serif",
                        fontWeight: 600,
                        color: selectedOption === option.id ? '#E71C24' : '#222222'
                      }}
                    >
                      {option.label}
                    </div>

                    {/* Checkmark */}
                    {selectedOption === option.id && (
                      <motion.div 
                        className="absolute top-6 right-6 w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: '#E71C24' }}
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ 
                          type: "spring",
                          stiffness: 200,
                          damping: 15
                        }}
                      >
                        <Check className="w-5 h-5 text-white" />
                      </motion.div>
                    )}
                  </div>

                  {/* Shimmer on hover */}
                  {hoveredOption === option.id && (
                    <motion.div
                      className="absolute inset-0 rounded-2xl"
                      style={{
                        background: 'linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.5) 50%, transparent 60%)',
                      }}
                      initial={{ x: '-100%' }}
                      animate={{ x: '100%' }}
                      transition={{ duration: 0.8 }}
                    />
                  )}
                </motion.button>
              ))}
            </div>

            {/* Acknowledgement Message */}
            {selectedOption && (
              <motion.div
                initial={{ opacity: 0, y: 20, height: 0 }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                exit={{ opacity: 0, y: -20, height: 0 }}
                transition={{ duration: 0.4 }}
                className="p-8 rounded-2xl relative overflow-hidden"
                style={{
                  backgroundColor: '#FEF7F7',
                  border: '2px solid rgba(231, 28, 36, 0.2)',
                }}
              >
                {/* Animated Background */}
                <motion.div
                  className="absolute inset-0"
                  style={{
                    background: 'radial-gradient(circle at top right, rgba(231, 28, 36, 0.08), transparent)',
                  }}
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.5, 0.8, 0.5]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                />

                <div className="relative flex items-start gap-4">
                  <motion.div 
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: '#E71C24' }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ 
                      type: "spring",
                      stiffness: 200,
                      damping: 15,
                      delay: 0.1
                    }}
                  >
                    <Check className="w-6 h-6 text-white" />
                  </motion.div>
                  <motion.p 
                    className="text-[18px] leading-[28px] pt-1.5"
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontWeight: 500,
                      color: '#212529'
                    }}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                  >
                    {acknowledgements[selectedOption]}
                  </motion.p>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
