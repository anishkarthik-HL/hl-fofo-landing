import { Home, Users, TrendingUp, DollarSign, Award } from "lucide-react";

export function CredibilityStrip() {
  const stats = [
    { icon: Home, label: "55,000+ homes delivered" },
    { icon: Users, label: "600+ in-house designers" },
    { icon: TrendingUp, label: "₹1400 Cr+ ARR" },
    { icon: Award, label: "50%+ CAGR growth" },
    { icon: DollarSign, label: "$114M+ funding raised" },
  ];

  return (
    <section 
      className="py-[80px]"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="max-w-[1280px] mx-auto px-[60px]">
        <h2 
          className="text-[32px] leading-[42px] text-center mb-12"
          style={{
            fontFamily: "'Lato', sans-serif",
            fontWeight: 500,
            color: '#222222'
          }}
        >
          HomeLane in Numbers
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="p-6 bg-white rounded-lg text-center"
              style={{ 
                border: '1px solid #DDDDDD',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)'
              }}
            >
              <div 
                className="w-12 h-12 mx-auto mb-4 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: '#E71C24' }}
              >
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div 
                className="text-[14px] leading-[20px]"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 600,
                  color: '#222222'
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
