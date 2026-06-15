import { useRef } from "react";
import { TrendingUp, Building2, MapPin, Zap } from "lucide-react";
import { motion, useInView } from "motion/react";

export function WhyNowSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const reasons = [
    {
      icon: TrendingUp,
      title: "Market Expansion",
      description: "The home interiors market is growing at 15%+ annually driven by urbanization and rising disposable incomes"
    },
    {
      icon: Building2,
      title: "Organized Brand Shift",
      description: "Consumers increasingly prefer organized interior brands over unorganized contractors for quality and reliability"
    },
    {
      icon: MapPin,
      title: "HomeLane City Expansion",
      description: "We're expanding to 50+ cities and need strong partners to serve local markets effectively"
    },
    {
      icon: Zap,
      title: "Early Partner Advantage",
      description: "First partners in each city get exclusive territories, better support, and market leadership positioning"
    }
  ];

  return (
    <section 
      ref={ref}
      className="py-16 md:py-20 lg:py-[100px]"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 lg:px-[60px]">
        <motion.h2 
          className="text-[28px] md:text-[36px] leading-[1.2] text-center mb-10 md:mb-16"
          style={{
            fontFamily: "'Lato', sans-serif",
            fontWeight: 600,
            color: '#222222'
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Why This Opportunity Exists Right Now
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              className="p-6 md:p-8 rounded-[16px]"
              style={{ 
                backgroundColor: '#FAFAFA',
                border: '1px solid #EEEEEE'
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
            >
              <div 
                className="w-12 h-12 md:w-14 md:h-14 mb-5 md:mb-6 rounded-[12px] flex items-center justify-center"
                style={{ backgroundColor: '#E71C24' }}
              >
                <reason.icon className="w-6 h-6 md:w-7 md:h-7 text-white" />
              </div>
              <h3 
                className="text-[18px] md:text-[20px] leading-[26px] md:leading-[28px] mb-2 md:mb-3"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 600,
                  color: '#222222'
                }}
              >
                {reason.title}
              </h3>
              <p 
                className="text-[14px] md:text-[16px] leading-[22px] md:leading-[24px]"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 400,
                  color: '#555555'
                }}
              >
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
