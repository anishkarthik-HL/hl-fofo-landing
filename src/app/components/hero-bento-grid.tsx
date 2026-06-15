import { useRef, useState } from "react";
import { ArrowRight, TrendingUp, Users, Home, Award, Sparkles, DollarSign } from "lucide-react";
import { motion, useInView } from "motion/react";

interface HeroBentoGridProps {
  onApplyClick: () => void;
}

export function HeroBentoGrid({ onApplyClick }: HeroBentoGridProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section 
      ref={ref}
      className="relative py-20 lg:py-32"
      style={{ backgroundColor: '#FAFAFA' }}
    >
      <div className="max-w-[1400px] mx-auto px-[60px]">
        
        {/* Header */}
        <div className="text-center mb-16">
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
            <Sparkles className="w-4 h-4" style={{ color: '#E71C24' }} />
            <span
              className="text-[14px] leading-[20px]"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontWeight: 600,
                color: '#E71C24'
              }}
            >
              Franchise Opportunity
            </span>
          </motion.div>

          <motion.h1
            className="text-[48px] lg:text-[64px] leading-[1.1] mb-6"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 700,
              color: '#222222'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Build Your Business with{" "}
            <span style={{ color: '#E71C24' }}>HomeLane</span>
          </motion.h1>

          <motion.p
            className="text-[20px] leading-[32px] max-w-2xl mx-auto"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 400,
              color: '#555555'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Partner with India's leading home interiors brand
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-12">
          
          {/* Large Hero Card - Spans 8 columns */}
          <motion.div
            className="md:col-span-8 relative h-[500px] rounded-3xl overflow-hidden group cursor-pointer"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            onMouseEnter={() => setHoveredCard(0)}
            onMouseLeave={() => setHoveredCard(null)}
            whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
          >
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
              alt="Modern Interior"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div 
              className="absolute inset-0 transition-all duration-300"
              style={{ 
                background: hoveredCard === 0 
                  ? 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 100%)'
                  : 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.1) 100%)'
              }}
            />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <h2
                className="text-[36px] lg:text-[44px] leading-[1.2] mb-4"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 700,
                  color: '#FFFFFF'
                }}
              >
                Launch Your Interior Design Franchise
              </h2>
              <p
                className="text-[18px] leading-[28px] mb-6 max-w-lg"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 400,
                  color: 'rgba(255, 255, 255, 0.9)'
                }}
              >
                Join 55,000+ successful projects and tap into India's ₹1.5 Lakh Crore market
              </p>
              <button
                onClick={onApplyClick}
                className="group/btn inline-flex items-center gap-2 px-6 py-3 rounded-xl"
                style={{
                  backgroundColor: '#E71C24',
                  color: '#FFFFFF',
                  fontFamily: "'Lato', sans-serif",
                  fontSize: '16px',
                  fontWeight: 700,
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                Apply Now
                <ArrowRight className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
              </button>
            </div>
          </motion.div>

          {/* Stat Cards - Span 4 columns, stacked */}
          <div className="md:col-span-4 space-y-6">
            
            {/* Stat Card 1 */}
            <motion.div
              className="relative h-[242px] rounded-3xl p-8 flex flex-col justify-between overflow-hidden"
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #DDDDDD'
              }}
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
              onMouseEnter={() => setHoveredCard(1)}
              onMouseLeave={() => setHoveredCard(null)}
              whileHover={{ y: -8, boxShadow: '0 16px 48px rgba(231, 28, 36, 0.12)', transition: { duration: 0.3 } }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: '#FEF7F7' }}
              >
                <TrendingUp className="w-6 h-6" style={{ color: '#E71C24' }} />
              </div>
              <div>
                <div
                  className="text-[48px] leading-[56px] mb-1"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 700,
                    color: '#222222'
                  }}
                >
                  ₹1,400Cr+
                </div>
                <div
                  className="text-[16px] leading-[24px]"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 500,
                    color: '#555555'
                  }}
                >
                  Annual Revenue Run Rate
                </div>
              </div>
            </motion.div>

            {/* Stat Card 2 */}
            <motion.div
              className="relative h-[242px] rounded-3xl p-8 flex flex-col justify-between overflow-hidden"
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #DDDDDD'
              }}
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.5 }}
              onMouseEnter={() => setHoveredCard(2)}
              onMouseLeave={() => setHoveredCard(null)}
              whileHover={{ y: -8, boxShadow: '0 16px 48px rgba(231, 28, 36, 0.12)', transition: { duration: 0.3 } }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: '#FEF7F7' }}
              >
                <Home className="w-6 h-6" style={{ color: '#E71C24' }} />
              </div>
              <div>
                <div
                  className="text-[48px] leading-[56px] mb-1"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 700,
                    color: '#222222'
                  }}
                >
                  55,000+
                </div>
                <div
                  className="text-[16px] leading-[24px]"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 500,
                    color: '#555555'
                  }}
                >
                  Homes Delivered Pan-India
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Row - 3 Equal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Feature Card 1 */}
          <motion.div
            className="relative h-[280px] rounded-3xl p-8 flex flex-col justify-between"
            style={{
              backgroundColor: '#E71C24',
              color: '#FFFFFF'
            }}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.6 }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}
            >
              <Users className="w-6 h-6" style={{ color: '#FFFFFF' }} />
            </div>
            <div>
              <div
                className="text-[40px] leading-[48px] mb-2"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 700
                }}
              >
                600+
              </div>
              <div
                className="text-[18px] leading-[26px]"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 500,
                  color: 'rgba(255, 255, 255, 0.9)'
                }}
              >
                In-house Expert Designers
              </div>
            </div>
          </motion.div>

          {/* Feature Card 2 */}
          <motion.div
            className="relative h-[280px] rounded-3xl p-8 flex flex-col justify-between"
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #DDDDDD'
            }}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.7 }}
            whileHover={{ y: -8, boxShadow: '0 16px 48px rgba(231, 28, 36, 0.12)', transition: { duration: 0.3 } }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: '#FEF7F7' }}
            >
              <Award className="w-6 h-6" style={{ color: '#E71C24' }} />
            </div>
            <div>
              <div
                className="text-[32px] leading-[40px] mb-2"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 700,
                  color: '#222222'
                }}
              >
                10 Years
              </div>
              <div
                className="text-[18px] leading-[26px]"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 500,
                  color: '#555555'
                }}
              >
                Flat Warranty on All Projects
              </div>
            </div>
          </motion.div>

          {/* Feature Card 3 */}
          <motion.div
            className="relative h-[280px] rounded-3xl p-8 flex flex-col justify-between"
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #DDDDDD'
            }}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.8 }}
            whileHover={{ y: -8, boxShadow: '0 16px 48px rgba(231, 28, 36, 0.12)', transition: { duration: 0.3 } }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: '#FEF7F7' }}
            >
              <DollarSign className="w-6 h-6" style={{ color: '#E71C24' }} />
            </div>
            <div>
              <div
                className="text-[32px] leading-[40px] mb-2"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 700,
                  color: '#222222'
                }}
              >
                $114M+
              </div>
              <div
                className="text-[18px] leading-[26px]"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 500,
                  color: '#555555'
                }}
              >
                Total Funding Raised
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
