import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Home, Users, TrendingUp, DollarSign } from "lucide-react";
import { motion, useInView } from "motion/react";

interface HeroSectionProps {
  onApplyClick: () => void;
  onTalkClick: () => void;
}

export function HeroSection({ onApplyClick, onTalkClick }: HeroSectionProps) {
  const [hoveredStat, setHoveredStat] = useState<number | null>(null);
  const [primaryButtonHover, setPrimaryButtonHover] = useState(false);
  const imageRef = useRef<HTMLDivElement>(null);

  const stats = [
    { icon: Home, label: "55,000+ Homes Delivered", color: "#E71C24" },
    { icon: Users, label: "600+ In-house Designers", color: "#E71C24" },
    { icon: TrendingUp, label: "₹1400 Cr+ ARR", color: "#E71C24" },
    { icon: DollarSign, label: "$114M+ Funding", color: "#E71C24" },
  ];

  const qualifiers = [
    "Interior Designers",
    "Architects",
    "Contractors",
    "Business Owners",
    "Investors",
  ];

  // Parallax effect on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (imageRef.current) {
        const scrolled = window.scrollY;
        imageRef.current.style.transform = `translateY(${scrolled * 0.3}px) scale(1.05)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative bg-white overflow-hidden min-h-screen flex items-center">
      <div className="max-w-[1400px] mx-auto px-[60px] py-[60px] w-full">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left Content */}
          <div className="space-y-12 z-10">
            {/* Staggered Headline Animation */}
            <div className="space-y-3">
              <div>
                <h1 
                  className="text-[56px] lg:text-[64px] leading-[1.1]"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 700,
                    color: '#222222'
                  }}
                >Build Your Own</h1>
              </div>
              
              <div>
                <h1 
                  className="text-[56px] lg:text-[64px] leading-[1.1]"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 700,
                    color: '#222222'
                  }}
                >
                  Interior Design Business
                </h1>
              </div>
              
              <div className="flex items-baseline gap-3">
                <h1 
                  className="text-[56px] lg:text-[64px] leading-[1.1]"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 700,
                    color: '#222222'
                  }}
                >
                  with
                </h1>
                <h1 
                  className="text-[56px] lg:text-[64px] leading-[1.1]"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 700,
                    color: '#E71C24'
                  }}
                >
                  HomeLane
                </h1>
              </div>
            </div>

            {/* Supporting Text with Animated Highlight */}
            <div>
              <p 
                className="text-[22px] leading-[34px] max-w-xl"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 400,
                  color: '#555555'
                }}
              >
                Tap into India's{" "}
                <span
                  className="relative inline-block"
                  style={{
                    fontWeight: 600,
                    color: '#E71C24'
                  }}
                >
                  ₹1.5 Lakh Crore home interiors market
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[2px]"
                    style={{ backgroundColor: '#E71C24' }}
                  />
                </span>
                {" "}and build a scalable interiors business powered by HomeLane's brand, technology, and operational ecosystem.
              </p>
            </div>

            {/* Interactive Stat Chips */}
            {/* <div className="flex flex-wrap gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  onMouseEnter={() => setHoveredStat(index)}
                  onMouseLeave={() => setHoveredStat(null)}
                  className="relative px-5 py-3 bg-white rounded-full cursor-pointer"
                  style={{ 
                    border: '1px solid #DDDDDD',
                    boxShadow: hoveredStat === index 
                      ? '0 8px 24px rgba(231, 28, 36, 0.15)' 
                      : '0 2px 8px rgba(0, 0, 0, 0.08)'
                  }}
                >
                  <div className="flex items-center gap-2">
                    <div>
                      <stat.icon 
                        className="w-4 h-4" 
                        style={{ color: stat.color }} 
                      />
                    </div>
                    <span 
                      className="text-[14px] leading-[20px]"
                      style={{
                        fontFamily: "'Lato', sans-serif",
                        fontWeight: 600,
                        color: '#222222'
                      }}
                    >
                      {stat.label}
                    </span>
                  </div>
                  
                  {hoveredStat === index && (
                    <div
                      className="absolute inset-0 rounded-full"
                      style={{ 
                        background: 'radial-gradient(circle at center, rgba(231, 28, 36, 0.05), transparent)',
                      }}
                    />
                  )}
                </div>
              ))}
            </div> */}

            {/* CTAs with Animations */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onApplyClick}
                onMouseEnter={() => setPrimaryButtonHover(true)}
                onMouseLeave={() => setPrimaryButtonHover(false)}
                className="relative overflow-hidden inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg"
                style={{
                  backgroundColor: '#E71C24',
                  color: '#FFFFFF',
                  fontFamily: "'Lato', sans-serif",
                  fontSize: '18px',
                  fontWeight: 700,
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 4px 16px rgba(231, 28, 36, 0.3)'
                }}
              >
                Apply for Franchise
                <div>
                  <ArrowRight className="w-5 h-5" />
                </div>
              </button>
            </div>

            {/* Micro Qualifier */}
            <div
              className="flex flex-wrap items-center gap-2 text-[14px] leading-[20px]"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontWeight: 400
              }}
            >
              {/* <span style={{ fontWeight: 600, color: '#222222' }}>Best suited for:</span>
              <span style={{ color: '#555555' }}>
                {qualifiers.join(" • ")}
              </span> */}
            </div>
          </div>

          {/* Right Image with Motion */}
          <div className="relative lg:h-[700px] h-[500px] rounded-2xl overflow-hidden">
            {/* Image with Parallax */}
            <div 
              ref={imageRef}
              className="absolute inset-0 w-full h-full"
              style={{ transform: 'scale(1.05)' }}
            >
              <img
                src="https://images.unsplash.com/photo-1766678545317-49f29b165597?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBpbnRlcmlvciUyMGRlc2lnbiUyMHNob3dyb29tJTIwZXhwZXJpZW5jZXxlbnwxfHx8fDE3NzM0NzMzMTR8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="HomeLane Experience Center"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Gradient Overlay */}
            <div 
              className="absolute inset-0"
              style={{ 
                background: 'linear-gradient(to top, rgba(0,0,0,0.4), transparent 60%)',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}