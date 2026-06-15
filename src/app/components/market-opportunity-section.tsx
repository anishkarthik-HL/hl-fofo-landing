import { TrendingUp, Home, Users } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";

export function MarketOpportunitySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const dataPoints = [
    {
      icon: Home,
      value: "₹1.5 Lakh Cr",
      label: "India's home interiors market",
      gradient: "from-red-50 to-white"
    },
    {
      icon: Users,
      value: "28 Lakh",
      label: "Homes designed in India every year",
      gradient: "from-orange-50 to-white"
    },
    {
      icon: TrendingUp,
      value: "87%",
      label: "Still run by informal contractors acting as designers",
      gradient: "from-pink-50 to-white"
    },
    {
      icon: TrendingUp,
      value: "$1.3T",
      label: "Where India's real estate market is headed by 2034",
      gradient: "from-pink-50 to-white"
    },
  ];

  return (
    <section 
      ref={ref}
      className="relative py-20 md:py-28 lg:py-[140px] overflow-hidden"
      style={{ backgroundColor: '#FAFAFA' }}
    >
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="1" fill="#E71C24" opacity="0.1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Animated Dots - fewer on mobile */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{
              backgroundColor: '#E71C24',
              opacity: 0.2,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      <div className="max-w-[1280px] mx-auto px-5 md:px-10 lg:px-[60px] relative z-10">
        <div className="space-y-12 md:space-y-20">
          {/* Title */}
          <motion.div 
            className="text-center space-y-4 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 
              className="text-[28px] md:text-[40px] lg:text-[48px] leading-[1.2]"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontWeight: 600,
                color: '#222222'
              }}
            >India needs to build{" "}
              <motion.span
                className="relative inline-block"
                style={{
                  color: '#E71C24',
                  fontWeight: 700
                }}
                animate={{
                  scale: isInView ? [1, 1.05, 1] : 1
                }}
                transition={{
                  duration: 0.8,
                  delay: 0.3
                }}
              >
                10 crore
                <motion.span
                  className="absolute -bottom-2 left-0 right-0 h-1 rounded-full"
                  style={{ backgroundColor: '#E71C24' }}
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.5 }}
                />
              </motion.span>
              {" "}new homes by 2030.
            </h2>
          </motion.div>

          {/* Interactive Insight Tiles */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8">
            {dataPoints.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                onHoverStart={() => setHoveredCard(index)}
                onHoverEnd={() => setHoveredCard(null)}
                className="relative group"
              >
                <motion.div
                  className={`relative h-full min-h-[140px] flex flex-row md:flex-col p-5 md:p-10 bg-gradient-to-br ${point.gradient} rounded-2xl overflow-hidden`}
                  style={{ 
                    border: '1px solid rgba(221, 221, 221, 0.5)',
                    boxShadow: hoveredCard === index 
                      ? '0 20px 60px rgba(231, 28, 36, 0.15)' 
                      : '0 4px 16px rgba(0, 0, 0, 0.06)'
                  }}
                  whileHover={{ 
                    y: -8,
                    transition: { duration: 0.3 }
                  }}
                  whileTap={{
                    y: -4,
                    scale: 0.98,
                    transition: { duration: 0.15 }
                  }}
                >
                  {/* Background Gradient Blob */}
                  <motion.div
                    className="absolute -top-10 -right-10 w-32 h-32 rounded-full"
                    style={{
                      background: 'radial-gradient(circle, rgba(231, 28, 36, 0.1), transparent)',
                    }}
                    animate={hoveredCard === index ? {
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 0.7, 0.5]
                    } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                  />

                  {/* Icon - 20% width on mobile, auto on desktop */}
                  <div className="relative w-[20%] md:w-auto flex-shrink-0">
                    <motion.div 
                      className="w-12 md:w-16 h-12 md:h-16 rounded-2xl flex items-center justify-center"
                      style={{ 
                        backgroundColor: '#E71C24',
                        boxShadow: '0 8px 24px rgba(231, 28, 36, 0.25)'
                      }}
                      animate={hoveredCard === index ? {
                        rotate: [0, -5, 5, 0],
                        scale: [1, 1.05, 1]
                      } : {}}
                      transition={{ duration: 0.5 }}
                    >
                      <point.icon className="w-6 md:w-8 h-6 md:h-8 text-white" />
                    </motion.div>
                  </div>

                  {/* Text - 80% width on mobile, auto on desktop */}
                  <div className="relative flex-1 md:flex-auto">
                    {/* Value */}
                    <div className="space-y-1 md:space-y-3 flex-1 flex flex-col justify-center">
                      <motion.div 
                        className="text-[26px] md:text-[36px] leading-[1]"
                        style={{
                          fontFamily: "'Lato', sans-serif",
                          fontWeight: 700,
                          color: '#E71C24'
                        }}
                        animate={hoveredCard === index ? {
                          scale: [1, 1.05, 1]
                        } : {}}
                        transition={{ duration: 0.3 }}
                      >
                        {point.value}
                      </motion.div>
                      
                      <div 
                        className="text-[14px] md:text-[18px] leading-[20px] md:leading-[26px]"
                        style={{
                          fontFamily: "'Lato', sans-serif",
                          fontWeight: 500,
                          color: '#212529'
                        }}
                      >
                        {point.label}
                      </div>
                    </div>
                  </div>

                  {/* Shine Effect on Hover */}
                  {hoveredCard === index && (
                    <motion.div
                      className="absolute inset-0"
                      style={{
                        background: 'linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.3) 50%, transparent 60%)',
                      }}
                      initial={{ x: '-100%' }}
                      animate={{ x: '100%' }}
                      transition={{ duration: 0.6 }}
                    />
                  )}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}