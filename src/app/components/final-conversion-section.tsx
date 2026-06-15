import { useState } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useFranchise } from "../context/FranchiseContext";

export function FinalConversionSection() {
  const { data, updateData } = useFranchise();
  const [formData, setFormData] = useState({
    name: data.name || "",
    phone: data.phone || "",
    city: data.city || "",
    profile: data.profile || ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateData('name', formData.name);
    updateData('phone', formData.phone);
    updateData('city', formData.city);
    updateData('profile', formData.profile);
    setSubmitted(true);
  };

  const handleTalkClick = () => {
    console.log("Talk to Partnership Team clicked");
  };

  return (
    <section 
      className="py-16 md:py-20 lg:py-[120px]"
      style={{ backgroundColor: '#FAFAFA' }}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 lg:px-[60px]">
        <div className="text-center mb-10 md:mb-16">
          <h2 
            className="text-[28px] md:text-[36px] lg:text-[42px] leading-[1.2] mb-4 md:mb-6"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 600,
              color: '#222222'
            }}
          >
            Ready to Start Your HomeLane Journey?
          </h2>
          <p 
            className="text-[15px] md:text-[18px] lg:text-[20px] leading-[24px] md:leading-[30px] max-w-3xl mx-auto"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 400,
              color: '#555555'
            }}
          >
            Join 100+ successful partners building scalable interior businesses with HomeLane's proven ecosystem
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 items-start">
          {/* Left - CTA Buttons */}
          <div className="space-y-5 md:space-y-6">
            <div
              className="p-6 md:p-10 bg-white rounded-[16px]"
              style={{ 
                border: '1px solid #EEEEEE',
                boxShadow: '0 2px 12px rgba(0, 0, 0, 0.04)'
              }}
            >
              <h3 
                className="text-[20px] md:text-[24px] leading-[32px] mb-5 md:mb-6"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 600,
                  color: '#222222'
                }}
              >
                Ready to get started?
              </h3>
              <div className="space-y-3 md:space-y-4">
                <button
                  className="w-full inline-flex items-center justify-center gap-2 px-[30px] py-4 md:py-[18px] rounded-lg transition-all duration-300"
                  style={{
                    backgroundColor: '#E71C24',
                    color: '#FFFFFF',
                    fontFamily: "'Lato', sans-serif",
                    fontSize: '16px',
                    fontWeight: 700,
                    border: 'none',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#C91820'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#E71C24'; }}
                >
                  Apply for Franchise
                  <ArrowRight className="w-5 h-5" />
                </button>
                
                <button
                  onClick={handleTalkClick}
                  className="w-full inline-flex items-center justify-center gap-2 px-[30px] py-4 md:py-[18px] rounded-lg transition-all duration-300"
                  style={{
                    backgroundColor: '#FAFAFA',
                    color: '#E71C24',
                    fontFamily: "'Lato', sans-serif",
                    fontSize: '16px',
                    fontWeight: 700,
                    border: '2px solid #E71C24',
                    cursor: 'pointer'
                  }}
                >
                  <MessageCircle className="w-5 h-5" />
                  Talk to Our Partnership Team
                </button>
              </div>
            </div>

            <div className="p-5 md:p-6 rounded-[12px]" style={{ backgroundColor: '#FFFFFF', border: '1px solid #EEEEEE' }}>
              <p 
                className="text-[13px] md:text-[14px] leading-[20px] text-center"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 400,
                  color: '#666666'
                }}
              >
                Our partnership team typically responds within 24 hours
              </p>
            </div>
          </div>

          {/* Right - Application Form */}
          <div
            className="p-6 md:p-10 bg-white rounded-[16px]"
            style={{ 
              border: '1px solid #EEEEEE',
              boxShadow: '0 4px 24px rgba(0, 0, 0, 0.08)'
            }}
          >
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
                <h3 
                  className="text-[20px] md:text-[24px] leading-[32px] mb-4 md:mb-6"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 600,
                    color: '#222222'
                  }}
                >
                  Start Your Application
                </h3>

                <div>
                  <label 
                    className="block text-[13px] md:text-[14px] leading-[20px] mb-2"
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontWeight: 400,
                      color: '#555555'
                    }}
                  >
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 md:px-5 py-3 rounded-lg"
                    style={{
                      border: '1px solid #DDDDDD',
                      fontFamily: "'Lato', sans-serif",
                      fontSize: '16px',
                      color: '#212529'
                    }}
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label 
                    className="block text-[13px] md:text-[14px] leading-[20px] mb-2"
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontWeight: 400,
                      color: '#555555'
                    }}
                  >
                    Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 md:px-5 py-3 rounded-lg"
                    style={{
                      border: '1px solid #DDDDDD',
                      fontFamily: "'Lato', sans-serif",
                      fontSize: '16px',
                      color: '#212529'
                    }}
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div>
                  <label 
                    className="block text-[13px] md:text-[14px] leading-[20px] mb-2"
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontWeight: 400,
                      color: '#555555'
                    }}
                  >
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                    className="w-full px-4 md:px-5 py-3 rounded-lg"
                    style={{
                      border: '1px solid #DDDDDD',
                      fontFamily: "'Lato', sans-serif",
                      fontSize: '16px',
                      color: '#212529'
                    }}
                    placeholder="Your city"
                  />
                </div>

                <div>
                  <label 
                    className="block text-[13px] md:text-[14px] leading-[20px] mb-2"
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontWeight: 400,
                      color: '#555555'
                    }}
                  >
                    Profile *
                  </label>
                  <select
                    required
                    value={formData.profile}
                    onChange={(e) => setFormData({...formData, profile: e.target.value})}
                    className="w-full px-4 md:px-5 py-3 rounded-lg"
                    style={{
                      border: '1px solid #DDDDDD',
                      fontFamily: "'Lato', sans-serif",
                      fontSize: '16px',
                      color: '#212529'
                    }}
                  >
                    <option value="">Select your profile</option>
                    <option value="designer">Interior Designer</option>
                    <option value="architect">Architect</option>
                    <option value="contractor">Contractor</option>
                    <option value="business-owner">Business Owner</option>
                    <option value="investor">Investor</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-[30px] py-[15px] rounded-lg transition-all duration-300"
                  style={{
                    backgroundColor: '#E71C24',
                    color: '#FFFFFF',
                    fontFamily: "'Lato', sans-serif",
                    fontSize: '16px',
                    fontWeight: 700,
                    border: 'none',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#C91820'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#E71C24'; }}
                >
                  Submit Application
                  <ArrowRight className="w-5 h-5" />
                </button>

                <p 
                  className="text-[11px] md:text-[12px] leading-[18px] text-center"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 400,
                    color: '#666666'
                  }}
                >
                  By submitting, you agree to our privacy policy and terms of service
                </p>
              </form>
            ) : (
              <div className="text-center py-8">
                <div 
                  className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: '#E71C24' }}
                >
                  <ArrowRight className="w-8 h-8 text-white" />
                </div>
                <h3 
                  className="text-[22px] md:text-[24px] leading-[32px] mb-3"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 600,
                    color: '#222222'
                  }}
                >
                  Application Submitted!
                </h3>
                <p 
                  className="text-[15px] md:text-[16px] leading-[24px]"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 400,
                    color: '#555555'
                  }}
                >
                  Thank you for your interest. Our partnership team will contact you within 24 hours to discuss next steps.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
