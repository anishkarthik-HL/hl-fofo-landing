import { useRef } from "react";
import { Calendar, Rocket, Building2, TrendingUp, ArrowRight } from "lucide-react";
import { motion, useInView } from "motion/react";

export function TimelineSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const timeline = [
    {
      icon: Calendar,
      period: "Days 1–30",
      title: "Onboarding & Training",
      description: "Complete partner onboarding, product training, platform setup, and your first design sessions with real customers.",
      milestones: ["Platform access activated", "Sales training completed", "Studio property finalized", "Studio design initiated", "First customer meetings conducted"],
      accentColor: "#E71C24",
    },
    {
      icon: Building2,
      period: "Days 30–60",
      title: "Studio Setup & Launch",
      description: "Set up your experience center, hire and train your team, activate marketing channels, and prepare for launch with support from the HomeLane team.",
      milestones: ["Studio design finalized", "Marketing channels activated", "Team hired and trained"],
      accentColor: "#4A90E2",
    },
    {
      icon: Rocket,
      period: "Days 60–90",
      title: "First Projects",
      description: "Begin project execution with dedicated support, close your first deals, and see the HomeLane system in action.",
      milestones: ["First projects signed", "Installations begin", "Revenue generation starts"],
      accentColor: "#059669",
    },
    {
      icon: TrendingUp,
      period: "After 90 Days",
      title: "Growth & Scale",
      description: "Scale operations, optimize performance, and explore expansion opportunities with ongoing HomeLane support.",
      milestones: ["Steady project pipeline", "Operational stability achieved", "Revenue growth momentum established"],
      accentColor: "#F59E0B",
    }
  ];

  return (
    <section 
      ref={ref}
      className="py-12 md:py-16 lg:py-20 relative overflow-hidden"
      style={{ backgroundColor: '#FAFAFA' }}
    >
      {/* Subtle dot pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="timeline-dots" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="16" cy="16" r="1" fill="#E71C24" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#timeline-dots)" />
        </svg>
      </div>

      <div className="max-w-[1280px] mx-auto px-5 md:px-10 lg:px-[60px] relative z-10">
        {/* Header */}
        <div className="text-center mb-10 md:mb-16">
          {/* <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 mb-5 md:mb-6 rounded-full"
            style={{
              backgroundColor: '#FEF7F7',
              border: '1px solid rgba(231, 28, 36, 0.2)'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <Calendar className="w-4 h-4" style={{ color: '#E71C24' }} />
            <span
              className="text-[13px] md:text-[14px] leading-[20px]"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontWeight: 600,
                color: '#E71C24'
              }}
            >
              Your Journey
            </span>
          </motion.div> */}

          <motion.h2 
            className="text-[28px] md:text-[36px] lg:text-[42px] leading-[1.2] mb-4 md:mb-6"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 600,
              color: '#222222'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Your First 90 Days as a HomeLane Partner
          </motion.h2>

          <motion.p
            className="text-[15px] md:text-[18px] leading-[24px] md:leading-[28px] max-w-2xl mx-auto"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 400,
              color: '#555555'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Most franchise stories go quiet after the cheque clears. Ours don't. Here's what HomeLane does in the months when you most need us to be doing something.
          </motion.p>
        </div>
        
        {/* Timeline */}
        <div className="relative">
          {/* Vertical connecting line - desktop */}
          <div 
            className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{ backgroundColor: '#EEEEEE' }}
          />
          {/* Animated progress line */}
          <motion.div 
            className="hidden lg:block absolute left-1/2 top-0 w-px -translate-x-1/2"
            style={{ backgroundColor: '#E71C24' }}
            initial={{ height: '0%' }}
            animate={isInView ? { height: '100%' } : {}}
            transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
          />

          {/* Mobile vertical line */}
          <div 
            className="lg:hidden absolute left-6 md:left-8 top-0 bottom-0 w-px"
            style={{ backgroundColor: '#EEEEEE' }}
          />
          {/* Mobile animated progress line */}
          <motion.div 
            className="lg:hidden absolute left-6 md:left-8 top-0 w-px"
            style={{ backgroundColor: '#E71C24' }}
            initial={{ height: '0%' }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 2, delay: 0.3, ease: "easeOut" }}
          />

          <div className="space-y-8 lg:space-y-0">
            {timeline.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={index}
                  className="relative"
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
                >
                  {/* Desktop layout - alternating sides */}
                  <div className={`hidden lg:grid lg:grid-cols-2 lg:gap-16 items-center`}>
                    {/* Left side */}
                    <div className={isEven ? '' : 'order-2'}>
                      <div className={`${isEven ? 'text-right pr-12' : 'pl-12'}`}>
                        <div className={`inline-flex items-center gap-2 mb-4 ${isEven ? 'flex-row-reverse' : ''}`}>
                          <span
                            className="text-[13px] leading-[20px] px-3 py-1 rounded-full"
                            style={{
                              fontFamily: "'Lato', sans-serif",
                              fontWeight: 600,
                              color: item.accentColor,
                              backgroundColor: `${item.accentColor}10`,
                            }}
                          >
                            {item.period}
                          </span>
                        </div>
                        <h3 
                          className="text-[24px] leading-[32px] mb-3"
                          style={{
                            fontFamily: "'Lato', sans-serif",
                            fontWeight: 600,
                            color: '#222222'
                          }}
                        >
                          {item.title}
                        </h3>
                        <p 
                          className="text-[15px] leading-[24px] mb-5"
                          style={{
                            fontFamily: "'Lato', sans-serif",
                            fontWeight: 400,
                            color: '#555555'
                          }}
                        >
                          {item.description}
                        </p>
                        <div className={`flex flex-wrap gap-2 ${isEven ? 'justify-end' : ''}`}>
                          {item.milestones.map((m, i) => (
                            <span
                              key={i}
                              className="text-[12px] leading-[16px] px-3 py-1.5 rounded-full"
                              style={{
                                fontFamily: "'Lato', sans-serif",
                                fontWeight: 500,
                                color: '#555555',
                                backgroundColor: '#FFFFFF',
                                border: '1px solid #EEEEEE',
                              }}
                            >
                              {m}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right side - empty for alternating */}
                    <div className={isEven ? 'order-2' : ''} />
                  </div>

                  {/* Center node - desktop */}
                  <div className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                    <motion.div
                      className="w-14 h-14 rounded-full flex items-center justify-center"
                      style={{
                        backgroundColor: item.accentColor,
                        boxShadow: `0 4px 20px ${item.accentColor}30`,
                      }}
                      whileHover={{ scale: 1.15 }}
                    >
                      <item.icon className="w-6 h-6 text-white" />
                    </motion.div>
                  </div>

                  {/* Mobile layout */}
                  <div className="lg:hidden flex gap-5 md:gap-6">
                    {/* Node */}
                    <div className="relative z-10 flex-shrink-0">
                      <motion.div
                        className="w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center"
                        style={{
                          backgroundColor: item.accentColor,
                          boxShadow: `0 4px 16px ${item.accentColor}30`,
                        }}
                        whileTap={{ scale: 1.15 }}
                        whileInView={{
                          scale: [0.8, 1.1, 1],
                        }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 + index * 0.15 }}
                      >
                        <item.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                      </motion.div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 pb-8">
                      <span
                        className="inline-block text-[12px] md:text-[13px] leading-[20px] px-3 py-1 rounded-full mb-3"
                        style={{
                          fontFamily: "'Lato', sans-serif",
                          fontWeight: 600,
                          color: item.accentColor,
                          backgroundColor: `${item.accentColor}10`,
                        }}
                      >
                        {item.period}
                      </span>
                      <h3 
                        className="text-[18px] md:text-[20px] leading-[26px] mb-2"
                        style={{
                          fontFamily: "'Lato', sans-serif",
                          fontWeight: 600,
                          color: '#222222'
                        }}
                      >
                        {item.title}
                      </h3>
                      <p 
                        className="text-[14px] md:text-[15px] leading-[22px] mb-4"
                        style={{
                          fontFamily: "'Lato', sans-serif",
                          fontWeight: 400,
                          color: '#555555'
                        }}
                      >
                        {item.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {item.milestones.map((m, i) => (
                          <span
                            key={i}
                            className="text-[11px] md:text-[12px] leading-[16px] px-2.5 py-1 rounded-full"
                            style={{
                              fontFamily: "'Lato', sans-serif",
                              fontWeight: 500,
                              color: '#555555',
                              backgroundColor: '#FFFFFF',
                              border: '1px solid #EEEEEE',
                            }}
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CTA after timeline */}
        <motion.div
          className="mt-12 md:mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <button
            onClick={() => window.dispatchEvent(new Event("open-floating-lead-form"))}
            className="inline-flex items-center gap-3 px-8 md:px-10 py-4 md:py-5 rounded-xl active:scale-[0.97]"
            style={{
              backgroundColor: "#E71C24",
              color: "#FFFFFF",
              fontFamily: "'Lato', sans-serif",
              fontSize: "16px",
              fontWeight: 700,
              border: "none",
              cursor: "pointer",
              boxShadow: "0 8px 32px rgba(231, 28, 36, 0.25)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#C91820";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#E71C24";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Become a Franchise Partner
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}