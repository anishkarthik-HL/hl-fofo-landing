import { motion } from "motion/react";

export function InvestorMarquee() {
  // Typical HomeLane investors or similar high-profile VC names as typographic placeholders
  const investors = [
    { name: "Peak XV", style: "font-serif tracking-tighter" },
    { name: "Accel", style: "font-sans font-black tracking-tight" },
    { name: "Pidilite", style: "font-sans font-bold tracking-widest uppercase" },
    { name: "Evolvence", style: "font-serif italic" },
    { name: "NuVentures", style: "font-sans font-medium uppercase tracking-[0.2em]" },
    { name: "JSW Ventures", style: "font-sans font-bold" },
  ];

  // We duplicate the array to create a seamless infinite loop
  const marqueeItems = [...investors, ...investors, ...investors];

  return (
    <section className="py-10 border-b border-[#F5F5F5] bg-[#FAFAFA] overflow-hidden flex flex-col items-center">
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.3333%); } /* Since we duplicated it 3 times, moving by 1/3 covers one full set */
        }
        .marquee-track {
          display: flex;
          width: fit-content;
          animation: scroll 20s linear infinite;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>
      
      <p 
        className="text-[14px] text-[#666666] uppercase tracking-[0.15em] mb-6 font-bold"
        style={{ fontFamily: "'Lato', sans-serif" }}
      >
        Backed by Top Global Investors
      </p>

      <div className="w-full relative flex items-center">
        {/* Fading edges for a premium look */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
        
        <div className="marquee-track flex items-center">
          {marqueeItems.map((investor, idx) => (
            <div 
              key={idx} 
              className="px-10 flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity duration-300 cursor-default"
            >
              <span className={`text-[28px] md:text-[32px] text-[#222222] whitespace-nowrap ${investor.style}`}>
                {investor.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
