import { useState, useRef } from "react";
import { Play, ArrowRight, TrendingUp, Users, Zap, Target } from "lucide-react";
import { motion, useInView } from "motion/react";

export function FounderVideoSplit() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [isPlaying, setIsPlaying] = useState(false);
  const [activePoint, setActivePoint] = useState(0);

  const keyPoints = [
    {
      icon: TrendingUp,
      title: "Market Transformation",
      description: "The home interiors industry is rapidly consolidating. Organized players are gaining market share at 3x the industry growth rate.",
      stat: "₹1.5L Cr",
      statLabel: "Market Size"
    },
    {
      icon: Zap,
      title: "Execution Excellence",
      description: "Traditional interior businesses struggle with vendor management, quality control, and timely delivery. Our integrated platform solves this.",
      stat: "45 Days",
      statLabel: "Avg Delivery"
    },
    {
      icon: Users,
      title: "Technology Edge",
      description: "HomeLane's proprietary design software, manufacturing integration, and CRM gives partners a 10-year competitive advantage.",
      stat: "600+",
      statLabel: "Designers"
    },
    {
      icon: Target,
      title: "Proven Partnership",
      description: "We've refined our franchise model through years of experience. From site selection to customer acquisition, we're with you at every step.",
      stat: "55,000+",
      statLabel: "Projects"
    }
  ];

  return (
    <section 
      ref={ref}
      className="py-[100px] relative overflow-hidden"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="max-w-[1400px] mx-auto px-[60px]">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            className="text-[40px] lg:text-[48px] leading-[1.2] mb-6"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 600,
              color: '#222222'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            Why Partner with HomeLane?
          </motion.h2>
          
          <motion.p
            className="text-[18px] leading-[28px] max-w-2xl mx-auto"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 400,
              color: '#555555'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Hear directly from our founders on the opportunity and how we support our partners
          </motion.p>
        </div>

        {/* Split Layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left: Video */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="relative rounded-2xl overflow-hidden h-[600px] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
                alt="Founder Interview"
                className="w-full h-full object-cover"
              />
              
              {/* Overlay */}
              <div 
                className="absolute inset-0 flex items-center justify-center transition-all duration-300"
                style={{ 
                  backgroundColor: isPlaying ? 'rgba(0, 0, 0, 0.3)' : 'rgba(0, 0, 0, 0.5)'
                }}
              >
                {!isPlaying && (
                  <motion.button
                    onClick={() => setIsPlaying(true)}
                    className="group relative w-20 h-20 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: '#E71C24' }}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Play className="w-10 h-10 text-white ml-1" fill="white" />
                    
                    {/* Pulse */}
                    <span 
                      className="absolute inset-0 rounded-full animate-ping opacity-75"
                      style={{ backgroundColor: '#E71C24' }}
                    />
                  </motion.button>
                )}
              </div>

              {/* Video Duration Badge */}
              <div 
                className="absolute top-6 right-6 px-4 py-2 rounded-full backdrop-blur-xl"
                style={{
                  backgroundColor: 'rgba(0, 0, 0, 0.6)',
                  border: '1px solid rgba(255, 255, 255, 0.2)'
                }}
              >
                <span
                  className="text-[14px] leading-[20px]"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 600,
                    color: '#FFFFFF'
                  }}
                >
                  8:45 min
                </span>
              </div>

              {/* Speaker Info */}
              <div 
                className="absolute bottom-6 left-6 right-6 p-5 rounded-xl backdrop-blur-2xl"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)'
                }}
              >
                <div
                  className="text-[12px] leading-[16px] mb-2"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 600,
                    color: 'rgba(255, 255, 255, 0.7)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}
                >
                  Co-Founders
                </div>
                <div
                  className="text-[20px] leading-[28px]"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 700,
                    color: '#FFFFFF'
                  }}
                >
                  Srikanth Iyer & Rama Harinath
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Key Points with Connected Lines */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            {keyPoints.map((point, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              >
                {/* Connecting Line */}
                {index < keyPoints.length - 1 && (
                  <div 
                    className="absolute left-6 top-16 w-0.5 h-[calc(100%+24px)]"
                    style={{ 
                      backgroundColor: activePoint >= index ? '#E71C24' : '#DDDDDD',
                      transition: 'background-color 0.3s ease'
                    }}
                  />
                )}

                <button
                  onClick={() => setActivePoint(index)}
                  className="w-full text-left relative"
                >
                  <div
                    className="flex gap-5 p-6 rounded-2xl transition-all duration-300"
                    style={{
                      backgroundColor: activePoint === index ? '#FEF7F7' : '#FFFFFF',
                      border: activePoint === index 
                        ? '2px solid #E71C24' 
                        : '1px solid #DDDDDD',
                      boxShadow: activePoint === index 
                        ? '0 12px 32px rgba(231, 28, 36, 0.15)'
                        : '0 2px 8px rgba(0, 0, 0, 0.04)',
                      cursor: 'pointer'
                    }}
                  >
                    {/* Icon */}
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300"
                      style={{
                        backgroundColor: activePoint === index ? '#E71C24' : '#FAFAFA'
                      }}
                    >
                      <point.icon 
                        className="w-6 h-6" 
                        style={{ 
                          color: activePoint === index ? '#FFFFFF' : '#E71C24'
                        }} 
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h3
                          className="text-[20px] leading-[28px]"
                          style={{
                            fontFamily: "'Lato', sans-serif",
                            fontWeight: 600,
                            color: '#222222'
                          }}
                        >
                          {point.title}
                        </h3>
                        
                        {activePoint === index && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.3 }}
                          >
                            <ArrowRight className="w-5 h-5" style={{ color: '#E71C24' }} />
                          </motion.div>
                        )}
                      </div>

                      <p
                        className="text-[15px] leading-[24px] mb-3"
                        style={{
                          fontFamily: "'Lato', sans-serif",
                          fontWeight: 400,
                          color: '#555555'
                        }}
                      >
                        {point.description}
                      </p>

                      {/* Stat */}
                      {activePoint === index && (
                        <motion.div
                          className="flex items-baseline gap-2"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: 0.1 }}
                        >
                          <span
                            className="text-[28px] leading-[36px]"
                            style={{
                              fontFamily: "'Lato', sans-serif",
                              fontWeight: 700,
                              color: '#E71C24'
                            }}
                          >
                            {point.stat}
                          </span>
                          <span
                            className="text-[14px] leading-[20px]"
                            style={{
                              fontFamily: "'Lato', sans-serif",
                              fontWeight: 500,
                              color: '#555555'
                            }}
                          >
                            {point.statLabel}
                          </span>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
