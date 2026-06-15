import { useState, useRef } from "react";
import { Store, Users, TrendingUp, Target, Zap, Shield, ArrowRight, CheckCircle2, Building2, BadgeCheck } from "lucide-react";
import { motion, useInView, AnimatePresence } from "motion/react";

interface ModelFeature {
  icon: any;
  title: string;
  description: string;
  highlight?: boolean;
}

interface Model {
  id: string;
  name: string;
  fullName: string;
  tagline: string;
  investment: string;
  space: string;
  breakeven: string;
  roi: string;
  features: ModelFeature[];
  gradient: string;
}

export function FranchiseModelInteractive() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [activeModel, setActiveModel] = useState<"fofo" | "foco">("fofo");

  const models: Record<string, Model> = {
    fofo: {
      id: "fofo",
      name: "FOFO",
      fullName: "Franchise Owned, Franchise Operated",
      tagline: "Full ownership, full control",
      investment: "₹25L–₹40L",
      space: "500–1000 sq ft",
      breakeven: "₹12L–₹15L monthly",
      roi: "Up to 300% in 3 years",
      gradient: "linear-gradient(135deg, #E71C24 0%, #C91820 100%)",
      features: [
        {
          icon: Store,
          title: "Your Own Studio",
          description: "Build and operate your HomeLane experience center",
          highlight: true
        },
        {
          icon: Users,
          title: "Dedicated Team",
          description: "Hire and manage your sales & design professionals",
          highlight: false
        },
        {
          icon: Zap,
          title: "Full Tech Platform",
          description: "HomeLane's proprietary design software & CRM",
          highlight: false
        },
        {
          icon: Shield,
          title: "Brand & Training",
          description: "Complete onboarding, marketing support, and brand equity",
          highlight: false
        }
      ]
    },
    foco: {
      id: "foco",
      name: "FOCO",
      fullName: "Franchise Owned, Company Operated",
      tagline: "Invest smart, we operate",
      investment: "₹35L–₹50L",
      space: "600–1200 sq ft",
      breakeven: "₹15L–₹20L monthly",
      roi: "Up to 250% in 3 years",
      gradient: "linear-gradient(135deg, #222222 0%, #444444 100%)",
      features: [
        {
          icon: Building2,
          title: "Capital Investment",
          description: "You provide the studio space and initial setup",
          highlight: true
        },
        {
          icon: BadgeCheck,
          title: "HomeLane Operates",
          description: "We manage daily operations, hiring, and customer delivery",
          highlight: false
        },
        {
          icon: TrendingUp,
          title: "Revenue Share",
          description: "Earn passive income from studio performance",
          highlight: false
        },
        {
          icon: Target,
          title: "Lower Risk",
          description: "Leverage our operational expertise and market presence",
          highlight: false
        }
      ]
    }
  };

  const selectedModel = models[activeModel];

  return (
    <section 
      ref={ref}
      className="py-12 md:py-16 lg:py-20 relative overflow-hidden"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      {/* Subtle Background Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `
            linear-gradient(#E71C24 1px, transparent 1px),
            linear-gradient(90deg, #E71C24 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px'
        }}
      />

      <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-[60px] relative z-10">
        
        {/* Header */}
        <div className="text-center mb-6 md:mb-10">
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
            <Building2 className="w-4 h-4" style={{ color: '#E71C24' }} />
            <span
              className="text-[13px] md:text-[14px] leading-[20px]"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontWeight: 600,
                color: '#E71C24'
              }}
            >
              Two Partnership Models
            </span>
          </motion.div> */}

          <motion.h2
            className="text-[28px] md:text-[40px] lg:text-[48px] leading-[1.2] mb-4 md:mb-6 max-w-4xl mx-auto"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 600,
              color: '#222222'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Choose the Model That Fits Your Vision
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
            Whether you want hands-on control or passive investment, we've designed a franchise model for you
          </motion.p>
        </div>

        {/* Model Toggle */}
        <motion.div
          className="flex justify-center mb-6 md:mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div
  className="flex w-full max-w-5xl rounded-full border border-[#DDDDDD] bg-[#FAFAFA] p-1.5 md:p-2"
>
  {Object.values(models).map((model) => {
    const isActive = activeModel === model.id;

    return (
      <button
        key={model.id}
        type="button"
        onClick={() => setActiveModel(model.id as "fofo" | "foco")}
        className="relative flex-1 min-w-0 rounded-full px-4 md:px-6 py-3 md:py-4 text-center transition-all duration-300"
        style={{
          backgroundColor: isActive ? "#FFFFFF" : "transparent",
          boxShadow: isActive ? "0 2px 8px rgba(0, 0, 0, 0.08)" : "none",
          border: "none",
          cursor: "pointer",
        }}
      >
        <div className="flex flex-col items-center justify-center">
          <span
            className="text-[16px] md:text-[18px] leading-[22px]"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 700,
              color: isActive ? "#E71C24" : "#444444",
            }}
          >
            {model.name}
          </span>
          <span
            className="mt-1 text-[12px] md:text-[14px] leading-[18px]"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 400,
              color: isActive ? "#666666" : "#888888",
            }}
          >
            {model.fullName}
          </span>
        </div>
      </button>
    );
  })}
</div>
        </motion.div>

        {/* Model Content */}
        <AnimatePresence mode="wait">
        <motion.div
          key={activeModel}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="max-w-[1200px] mx-auto"
        >
          {/* Hero Card */}
          <div 
            className="rounded-[16px] md:rounded-[24px] p-6 md:p-8 mb-6 md:mb-8 relative overflow-hidden"
            style={{
              background: selectedModel.gradient,
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)'
            }}
          >
            {/* Decorative circles */}
            <div 
              className="absolute top-0 right-0 w-48 md:w-64 h-48 md:h-64 rounded-full blur-3xl opacity-20"
              style={{ backgroundColor: '#FFFFFF' }}
            />
            <div 
              className="absolute bottom-0 left-0 w-64 md:w-96 h-64 md:h-96 rounded-full blur-3xl opacity-10"
              style={{ backgroundColor: '#FFFFFF' }}
            />

            <div className="relative z-10">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-5 md:mb-6 gap-3">
                <div>
                  <h3
                    className="text-[24px] md:text-[32px] leading-[1.2] mb-2"
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontWeight: 700,
                      color: '#FFFFFF'
                    }}
                  >
                    {selectedModel.name} Model
                  </h3>
                  <p
                    className="text-[16px] md:text-[18px] leading-[28px] opacity-90"
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontWeight: 400,
                      color: '#FFFFFF'
                    }}
                  >
                    {selectedModel.tagline}
                  </p>
                </div>
                <div
                  className="self-start px-4 md:px-5 py-2 rounded-full"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    backdropFilter: 'blur(10px)'
                  }}
                >
                  <span
                    className="text-[13px] md:text-[14px] leading-[20px]"
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontWeight: 600,
                      color: '#FFFFFF'
                    }}
                  >
                    Recommended
                  </span>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {[
                  { label: "Investment", value: selectedModel.investment, icon: Target },
                  { label: "Studio Size", value: selectedModel.space, icon: Store },
                  { label: "Break-Even", value: selectedModel.breakeven, icon: TrendingUp },
                  { label: "ROI Potential", value: selectedModel.roi, icon: Zap }
                ].map((stat, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex items-center gap-2 mb-2 md:mb-3">
                      <stat.icon className="w-4 md:w-5 h-4 md:h-5 opacity-80" style={{ color: '#FFFFFF' }} />
                      <span
                        className="text-[12px] md:text-[14px] leading-[20px] opacity-80"
                        style={{
                          fontFamily: "'Lato', sans-serif",
                          fontWeight: 400,
                          color: '#FFFFFF'
                        }}
                      >
                        {stat.label}
                      </span>
                    </div>
                    <div
                      className="text-[18px] md:text-[24px] leading-[1.2]"
                      style={{
                        fontFamily: "'Lato', sans-serif",
                        fontWeight: 700,
                        color: '#FFFFFF'
                      }}
                    >
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            {selectedModel.features.map((feature, idx) => (
              <motion.div
                key={idx}
                className="p-5 md:p-6 rounded-[16px] relative overflow-hidden group cursor-pointer"
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #DDDDDD',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
                  transition: 'all 0.3s ease'
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + idx * 0.1 }}
                whileHover={{ 
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
                  borderColor: '#E71C24'
                }}
              >
                {feature.highlight && (
                  <div 
                    className="absolute top-0 right-0 px-3 py-1 rounded-bl-lg"
                    style={{
                      backgroundColor: '#E71C24',
                    }}
                  >
                    <span
                      className="text-[11px] md:text-[12px] leading-[16px]"
                      style={{
                        fontFamily: "'Lato', sans-serif",
                        fontWeight: 600,
                        color: '#FFFFFF'
                      }}
                    >
                      KEY FEATURE
                    </span>
                  </div>
                )}

                <div className="flex items-start gap-3 md:gap-4">
                  <div
                    className="w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      backgroundColor: '#FEF7F7',
                      border: '1px solid rgba(231, 28, 36, 0.1)'
                    }}
                  >
                    <feature.icon className="w-5 md:w-6 h-5 md:h-6" style={{ color: '#E71C24' }} />
                  </div>
                  <div className="flex-1">
                    <h4
                      className="text-[16px] md:text-[18px] leading-[24px] mb-1 md:mb-2"
                      style={{
                        fontFamily: "'Lato', sans-serif",
                        fontWeight: 600,
                        color: '#222222'
                      }}
                    >
                      {feature.title}
                    </h4>
                    <p
                      className="text-[14px] md:text-[16px] leading-[22px] md:leading-[24px]"
                      style={{
                        fontFamily: "'Lato', sans-serif",
                        fontWeight: 400,
                        color: '#555555'
                      }}
                    >
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            className="mt-6 md:mt-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <button
              className="inline-flex items-center gap-3 px-8 py-4 rounded-lg group"
              style={{
                backgroundColor: '#E71C24',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 16px rgba(231, 28, 36, 0.2)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#C91820';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 24px rgba(231, 28, 36, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#E71C24';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 16px rgba(231, 28, 36, 0.2)';
              }}
            >
              <span
                className="text-[15px] md:text-[16px] leading-[20px]"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 700,
                  color: '#FFFFFF'
                }}
              >
                Explore {selectedModel.name} in Detail
              </span>
              <ArrowRight 
                className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" 
                style={{ color: '#FFFFFF' }} 
              />
            </button>
            
            <p
              className="mt-4 text-[13px] md:text-[14px] leading-[20px]"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontWeight: 400,
                color: '#666666'
              }}
            >
              Download detailed franchise brochure with financial projections
            </p>
          </motion.div>
        </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}