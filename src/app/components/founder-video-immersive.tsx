import { useState, useRef, useEffect } from "react";
import { Play, Volume2, Maximize, Quote, CheckCircle2 } from "lucide-react";
import { motion, useInView, useScroll, useTransform } from "motion/react";

export function FounderVideoImmersive() {
  const ref = useRef(null);
  const videoRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);

  const { scrollYProgress } = useScroll({
    target: videoRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  const keyTakeaways = [
    "India's home interiors market is shifting from unorganized to organized players",
    "Technology and manufacturing integration is key to scaling profitably",
    "HomeLane provides end-to-end support from setup to operations",
    "Strong unit economics with proven ROI across existing franchise partners"
  ];

  return (
    <section 
      ref={ref}
      className="relative py-[120px] overflow-hidden"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      {/* Background Gradient */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: 'radial-gradient(circle at 50% 0%, #FEF7F7 0%, transparent 70%)'
        }}
      />

      <div className="relative z-10">
        
        {/* Header */}
        <div className="max-w-[900px] mx-auto px-[60px] mb-16 text-center">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full"
            style={{
              backgroundColor: '#FEF7F7',
              border: '1px solid rgba(231, 28, 36, 0.2)'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <div 
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: '#E71C24' }}
            />
            <span
              className="text-[14px] leading-[20px]"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontWeight: 600,
                color: '#E71C24'
              }}
            >
              Watch Now
            </span>
          </motion.div>

          <motion.h2
            className="text-[44px] lg:text-[56px] leading-[1.15] mb-6"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 700,
              color: '#222222'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            A Message from Our Founders
          </motion.h2>

          <motion.p
            className="text-[20px] leading-[32px]"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 400,
              color: '#555555'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Discover why leading professionals are building their future with HomeLane
          </motion.p>
        </div>

        {/* Immersive Video Container */}
        <motion.div
          ref={videoRef}
          className="relative max-w-[1600px] mx-auto px-[20px] mb-20"
          style={{ scale, opacity }}
        >
          <div className="relative rounded-3xl overflow-hidden h-[700px] shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1553877522-43269d4ea984?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
              alt="HomeLane Leadership"
              className="w-full h-full object-cover"
            />
            
            {/* Gradient Overlay */}
            <div 
              className="absolute inset-0"
              style={{ 
                background: isPlaying 
                  ? 'linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 50%)'
                  : 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 100%)'
              }}
            />

            {/* Play Button */}
            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.button
                  onClick={() => setIsPlaying(true)}
                  className="group relative"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div
                    className="w-24 h-24 rounded-full flex items-center justify-center relative z-10"
                    style={{ 
                      backgroundColor: '#E71C24',
                      boxShadow: '0 24px 64px rgba(231, 28, 36, 0.4)'
                    }}
                  >
                    <Play className="w-12 h-12 text-white ml-2" fill="white" />
                  </div>
                  
                  {/* Animated Rings */}
                  <span 
                    className="absolute inset-0 rounded-full animate-ping opacity-75"
                    style={{ backgroundColor: '#E71C24' }}
                  />
                  <span 
                    className="absolute inset-[-20px] rounded-full animate-pulse opacity-50"
                    style={{ backgroundColor: '#E71C24' }}
                  />
                </motion.button>
              </div>
            )}

            {/* Video Controls Overlay (when playing) */}
            {isPlaying && (
              <motion.div
                className="absolute bottom-0 left-0 right-0 p-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div className="flex items-center gap-4">
                  <button
                    className="w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-xl"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.2)',
                      border: '1px solid rgba(255, 255, 255, 0.3)'
                    }}
                  >
                    <Play className="w-5 h-5 text-white" fill="white" />
                  </button>
                  
                  {/* Progress Bar */}
                  <div 
                    className="flex-1 h-1 rounded-full overflow-hidden"
                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.3)' }}
                  >
                    <div 
                      className="h-full"
                      style={{ 
                        backgroundColor: '#E71C24',
                        width: '35%'
                      }}
                    />
                  </div>

                  <button
                    className="w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-xl"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.2)',
                      border: '1px solid rgba(255, 255, 255, 0.3)'
                    }}
                  >
                    <Volume2 className="w-5 h-5 text-white" />
                  </button>

                  <button
                    className="w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-xl"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.2)',
                      border: '1px solid rgba(255, 255, 255, 0.3)'
                    }}
                  >
                    <Maximize className="w-5 h-5 text-white" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Bottom Info Card */}
            <motion.div
              className="absolute bottom-8 left-8 max-w-md p-6 rounded-2xl backdrop-blur-2xl"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.15)',
                border: '1px solid rgba(255, 255, 255, 0.2)'
              }}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.5 }}
            >
              <div
                className="text-[14px] leading-[20px] mb-2"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 600,
                  color: 'rgba(255, 255, 255, 0.8)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}
              >
                Featured Speaker
              </div>
              <div
                className="text-[24px] leading-[32px] mb-1"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 700,
                  color: '#FFFFFF'
                }}
              >
                Srikanth Iyer & Rama Harinath
              </div>
              <div
                className="text-[16px] leading-[24px]"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 500,
                  color: 'rgba(255, 255, 255, 0.9)'
                }}
              >
                Co-Founders, HomeLane
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Key Takeaways Section */}
        <div className="max-w-[1200px] mx-auto px-[60px]">
          <div className="grid md:grid-cols-2 gap-12">
            
            {/* Left: Quote */}
            <motion.div
              className="relative p-10 rounded-2xl"
              style={{
                backgroundColor: '#FEF7F7',
                border: '1px solid rgba(231, 28, 36, 0.1)'
              }}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.6 }}
            >
              <Quote className="w-12 h-12 mb-6" style={{ color: '#E71C24', opacity: 0.3 }} />
              
              <p
                className="text-[20px] leading-[32px] mb-6"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 500,
                  color: '#222222',
                  fontStyle: 'italic'
                }}
              >
                "We're not just offering a franchise — we're building a partnership ecosystem 
                where technology, design excellence, and operational support come together to 
                create sustainable, profitable businesses."
              </p>

              <div>
                <div
                  className="text-[16px] leading-[24px] mb-1"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 600,
                    color: '#222222'
                  }}
                >
                  Srikanth Iyer
                </div>
                <div
                  className="text-[14px] leading-[20px]"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 500,
                    color: '#555555'
                  }}
                >
                  Co-Founder & CEO
                </div>
              </div>
            </motion.div>

            {/* Right: Key Takeaways */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.7 }}
            >
              <h3
                className="text-[24px] leading-[32px] mb-6"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 600,
                  color: '#222222'
                }}
              >
                Key Takeaways
              </h3>

              <div className="space-y-4">
                {keyTakeaways.map((takeaway, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start gap-3 p-4 rounded-xl"
                    style={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #DDDDDD'
                    }}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                  >
                    <CheckCircle2 
                      className="w-5 h-5 flex-shrink-0 mt-0.5" 
                      style={{ color: '#E71C24' }} 
                    />
                    <p
                      className="text-[16px] leading-[24px]"
                      style={{
                        fontFamily: "'Lato', sans-serif",
                        fontWeight: 500,
                        color: '#222222'
                      }}
                    >
                      {takeaway}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
