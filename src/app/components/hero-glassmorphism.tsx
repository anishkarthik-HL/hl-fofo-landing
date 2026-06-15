import { useRef, useState } from "react";
import { ArrowRight, Play, Award, Zap, Shield } from "lucide-react";
import { motion, useInView, useScroll, useTransform } from "motion/react";

interface HeroGlasmorphismProps {
  onApplyClick: () => void;
}

export function HeroGlasmorphism({ onApplyClick }: HeroGlasmorphismProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const { scrollY } = useScroll();
  
  const y1 = useTransform(scrollY, [0, 500], [0, 150]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const highlights = [
    { icon: Award, text: "10-Year Warranty", color: "#E71C24" },
    { icon: Zap, text: "45-Day Delivery", color: "#E71C24" },
    { icon: Shield, text: "$114M+ Funded", color: "#E71C24" },
  ];

  return (
    <section 
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Full-Bleed Background Image */}
      <motion.div 
        className="absolute inset-0"
        style={{ y: y1 }}
      >
        <img
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
          alt="Luxury Interior"
          className="w-full h-full object-cover"
        />
        {/* Dark Overlay */}
        <div 
          className="absolute inset-0"
          style={{ 
            background: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 100%)'
          }}
        />
      </motion.div>

      {/* Content */}
      <motion.div 
        className="relative z-10 max-w-[1400px] mx-auto px-[60px] py-[120px] w-full"
        style={{ opacity }}
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Main Content */}
          <div className="space-y-8">
            
            {/* Glassmorphic Badge */}
            <motion.div
              className="inline-flex items-center gap-3 px-5 py-3 rounded-full backdrop-blur-xl"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.15)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
              }}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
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
                  color: '#FFFFFF'
                }}
              >
                Partner Opportunity • FOFO & FOCO Models
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              className="text-[56px] lg:text-[72px] leading-[1.1]"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontWeight: 700,
                color: '#FFFFFF'
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              Launch Your Interior Design Business
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              className="text-[22px] leading-[34px] max-w-xl"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontWeight: 400,
                color: 'rgba(255, 255, 255, 0.9)'
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              Join India's most trusted home interiors brand. Proven systems, 
              technology platform, and end-to-end support.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <button
                onClick={onApplyClick}
                className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-xl overflow-hidden"
                style={{
                  backgroundColor: '#E71C24',
                  color: '#FFFFFF',
                  fontFamily: "'Lato', sans-serif",
                  fontSize: '18px',
                  fontWeight: 700,
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 16px 40px rgba(231, 28, 36, 0.4)'
                }}
              >
                <span className="relative z-10">Apply Now</span>
                <ArrowRight className="w-5 h-5 relative z-10 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                className="group inline-flex items-center gap-3 px-8 py-4 rounded-xl backdrop-blur-xl"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.15)',
                  color: '#FFFFFF',
                  fontFamily: "'Lato', sans-serif",
                  fontSize: '18px',
                  fontWeight: 600,
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  cursor: 'pointer'
                }}
              >
                <Play className="w-5 h-5" fill="white" />
                Watch Overview
              </button>
            </motion.div>

            {/* Highlight Pills */}
            <motion.div
              className="flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-xl"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)'
                  }}
                >
                  <item.icon className="w-4 h-4" style={{ color: '#FFFFFF' }} />
                  <span
                    className="text-[14px] leading-[20px]"
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontWeight: 500,
                      color: '#FFFFFF'
                    }}
                  >
                    {item.text}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Floating Glass Cards */}
          <motion.div 
            className="relative h-[600px] hidden lg:block"
            style={{ y: y2 }}
          >
            {/* Card 1 - Top */}
            <motion.div
              className="absolute top-0 right-0 w-80 p-8 rounded-2xl backdrop-blur-2xl"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                boxShadow: '0 24px 64px rgba(0, 0, 0, 0.2)'
              }}
              initial={{ opacity: 0, x: 50, y: -50 }}
              animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
            >
              <div
                className="text-[48px] leading-[56px] mb-2"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 700,
                  color: '#FFFFFF'
                }}
              >
                ₹1.5L Cr
              </div>
              <div
                className="text-[16px] leading-[24px]"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 500,
                  color: 'rgba(255, 255, 255, 0.8)'
                }}
              >
                Total Market Size
              </div>
            </motion.div>

            {/* Card 2 - Middle */}
            <motion.div
              className="absolute top-40 right-20 w-72 p-6 rounded-2xl backdrop-blur-2xl"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                boxShadow: '0 24px 64px rgba(0, 0, 0, 0.2)'
              }}
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
            >
              <div
                className="text-[40px] leading-[48px] mb-2"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 700,
                  color: '#FFFFFF'
                }}
              >
                55,000+
              </div>
              <div
                className="text-[16px] leading-[24px]"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 500,
                  color: 'rgba(255, 255, 255, 0.8)'
                }}
              >
                Homes Delivered
              </div>
            </motion.div>

            {/* Card 3 - Bottom */}
            <motion.div
              className="absolute bottom-0 right-10 w-64 p-6 rounded-2xl backdrop-blur-2xl"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                boxShadow: '0 24px 64px rgba(0, 0, 0, 0.2)'
              }}
              initial={{ opacity: 0, x: 50, y: 50 }}
              animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.7 }}
              whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
            >
              <div
                className="text-[36px] leading-[44px] mb-2"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 700,
                  color: '#FFFFFF'
                }}
              >
                600+
              </div>
              <div
                className="text-[16px] leading-[24px]"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 500,
                  color: 'rgba(255, 255, 255, 0.8)'
                }}
              >
                Expert Designers
              </div>
            </motion.div>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}
