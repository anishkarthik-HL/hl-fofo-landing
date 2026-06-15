import { useState, useRef } from "react";
import { ArrowRight, Check } from "lucide-react";
import { motion, useInView, AnimatePresence } from "motion/react";

interface HeroCenteredGradientProps {
  onApplyClick: () => void;
}

const CITIES = [
  "Ahmedabad","Bangalore","Bhopal","Chennai","Coimbatore","Delhi","Ghaziabad",
  "Gurgaon","Hyderabad","Indore","Jaipur","Kochi","Kolkata","Lucknow","Mumbai",
  "Nagpur","Noida","Patna","Pune","Surat","Thane","Vadodara","Visakhapatnam",
];

const BACKGROUND_OPTIONS = [
  "Interior Designer","Architect","Contractor","Business Owner",
  "Investor","Exploring Opportunities",
];

const INVESTMENT_OPTIONS = [
  "₹20L–₹35L","₹35L–₹50L","₹50L–₹75L","₹75L–₹1Cr+",
];

const SELECT_ARROW = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23999999' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`;

const fieldStyle = (filled?: boolean): React.CSSProperties => ({
  fontFamily: "'Lato', sans-serif",
  fontSize: "15px",
  fontWeight: 400,
  color: filled ? "#212529" : "#999999",
  backgroundColor: "#FFFFFF",
  border: `1px solid ${filled ? "#E71C24" : "#DDDDDD"}`,
  borderRadius: "4px",
  width: "100%",
  padding: "11px 16px",
  outline: "none",
  transition: "border-color 0.2s",
  boxSizing: "border-box" as const,
});

const selectStyle = (filled?: boolean): React.CSSProperties => ({
  ...fieldStyle(filled),
  backgroundImage: SELECT_ARROW,
  backgroundRepeat: "no-repeat",
  backgroundPosition: "right 14px center",
  appearance: "none" as const,
  cursor: "pointer",
  paddingRight: "36px",
});

export function HeroCenteredGradient({ onApplyClick }: HeroCenteredGradientProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const [step, setStep] = useState<1 | 2>(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "", phone: "", city: "",
    background: "", investment: "",
  });

  const handleStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.phone && formData.city) setStep(2);
  };

  const handleStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const onFocus = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderColor = "#E71C24";
  };
  const onBlur = (val: string) => (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderColor = val ? "#E71C24" : "#DDDDDD";
  };

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: "#F2F2F2", minHeight: "calc(100vh - 70px)" }}
    >
      <div className="flex flex-col lg:flex-row min-h-[calc(100vh-70px)]">

        {/* LEFT: Hero image + copy */}
        <div className="relative lg:flex-1 flex flex-col justify-end overflow-hidden" style={{ minHeight: "420px" }}>
          <img
            src="/images/storefront.jpg"
            alt="HomeLane Studio"
            className="absolute inset-0 w-full h-full object-cover object-center"
            style={{ filter: "brightness(0.82)" }}
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to right, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.25) 60%, transparent 100%)" }}
          />
          <motion.div
            className="relative z-10 px-8 md:px-14 pb-12 md:pb-16 pt-12"
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[13px] md:text-[14px] mb-3 tracking-wider uppercase"
              style={{ fontFamily: "'Lato', sans-serif", fontWeight: 600, color: "rgba(255,255,255,0.75)" }}>
              India's Most Trusted Home Interiors Brand
            </p>
            <h1
              className="text-[32px] md:text-[48px] lg:text-[52px] leading-[1.12] mb-4"
              style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, color: "#FFFFFF", maxWidth: "560px" }}
            >
              Partner with India's most trusted name for{" "}
              <span style={{ color: "#FF4B55" }}>home interiors.</span>
            </h1>
            <p className="text-[15px] md:text-[17px] leading-[1.55]"
              style={{ fontFamily: "'Lato', sans-serif", fontWeight: 400, color: "rgba(255,255,255,0.85)", maxWidth: "440px" }}>
              Earn 300%* ROI in 3 years. Backed by Sequoia, Accel & Pidilite.
            </p>
            <p className="mt-2 text-[11px]" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'Lato', sans-serif" }}>
              *T&amp;C apply
            </p>
          </motion.div>
        </div>

        {/* RIGHT: 2-step form card */}
        <motion.div
          id="hero-form"
          className="relative z-10 flex items-center justify-center lg:justify-end px-5 md:px-10 lg:px-14 py-10 lg:py-12"
          style={{ backgroundColor: "#F2F2F2", minWidth: "min(100%, 480px)" }}
          initial={{ opacity: 0, x: 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div
            className="w-full rounded-[12px] p-6 md:p-8"
            style={{ backgroundColor: "#FFFFFF", boxShadow: "0 8px 40px rgba(0,0,0,0.12)", maxWidth: "420px" }}
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <>
                  {step === 1 && (
                    <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                      {/* Header */}
                      <div className="flex items-center justify-between mb-5">
                        <h2 className="text-[20px] md:text-[22px] leading-[1.25]"
                          style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, color: "#222222" }}>
                          Register with HomeLane
                        </h2>
                        <span className="text-[12px] px-2 py-0.5 rounded-full"
                          style={{ backgroundColor: "#FEF7F7", color: "#E71C24", fontFamily: "'Lato', sans-serif", fontWeight: 600 }}>
                          1 of 2
                        </span>
                      </div>

                      <form onSubmit={handleStep1} className="space-y-3">
                        <input
                          type="text" placeholder="Name" value={formData.name} required
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          style={fieldStyle(!!formData.name)}
                          onFocus={onFocus} onBlur={onBlur(formData.name)}
                        />
                        <input
                          type="tel" placeholder="Mobile number" value={formData.phone} required
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })}
                          style={fieldStyle(!!formData.phone)}
                          onFocus={onFocus} onBlur={onBlur(formData.phone)}
                        />
                        <select
                          value={formData.city} required
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          style={selectStyle(!!formData.city)}
                          onFocus={onFocus} onBlur={onBlur(formData.city)}
                        >
                          <option value="">Select your city</option>
                          {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>

                        <button type="submit" className="w-full py-3.5 rounded-[4px] flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98]"
                          style={{ backgroundColor: "#E71C24", color: "#FFFFFF", fontFamily: "'Lato', sans-serif", fontSize: "16px", fontWeight: 700, border: "none", cursor: "pointer" }}
                          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#C91820")}
                          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#E71C24")}>
                          Next <ArrowRight className="w-4 h-4" />
                        </button>
                      </form>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                      <div className="flex items-center justify-between mb-5">
                        <h2 className="text-[20px] md:text-[22px] leading-[1.25]"
                          style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, color: "#222222" }}>
                          A bit more about you
                        </h2>
                        <span className="text-[12px] px-2 py-0.5 rounded-full"
                          style={{ backgroundColor: "#FEF7F7", color: "#E71C24", fontFamily: "'Lato', sans-serif", fontWeight: 600 }}>
                          2 of 2
                        </span>
                      </div>

                      <form onSubmit={handleStep2} className="space-y-3">
                        <select
                          value={formData.background} required
                          onChange={(e) => setFormData({ ...formData, background: e.target.value })}
                          style={selectStyle(!!formData.background)}
                          onFocus={onFocus} onBlur={onBlur(formData.background)}
                        >
                          <option value="">What best describes you?</option>
                          {BACKGROUND_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                        </select>

                        <select
                          value={formData.investment} required
                          onChange={(e) => setFormData({ ...formData, investment: e.target.value })}
                          style={selectStyle(!!formData.investment)}
                          onFocus={onFocus} onBlur={onBlur(formData.investment)}
                        >
                          <option value="">Approximate investment budget?</option>
                          {INVESTMENT_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                        </select>

                        <button type="submit" className="w-full py-3.5 rounded-[4px] flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98]"
                          style={{ backgroundColor: "#E71C24", color: "#FFFFFF", fontFamily: "'Lato', sans-serif", fontSize: "16px", fontWeight: 700, border: "none", cursor: "pointer" }}
                          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#C91820")}
                          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#E71C24")}>
                          Sign up now
                        </button>

                        <button type="button" onClick={() => setStep(1)} className="w-full text-center text-[13px] cursor-pointer"
                          style={{ background: "none", border: "none", color: "#999999", fontFamily: "'Lato', sans-serif" }}>
                          ← Back
                        </button>
                      </form>
                    </motion.div>
                  )}
                </>
              ) : (
                <motion.div key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }} className="text-center py-6">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: "#E7F8EE" }}>
                    <Check className="w-7 h-7" style={{ color: "#059669" }} strokeWidth={2.5} />
                  </div>
                  <h3 className="text-[20px] leading-[1.3] mb-2" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, color: "#222222" }}>
                    Thank You, {formData.name.split(" ")[0]}!
                  </h3>
                  <p className="text-[14px] leading-[1.6]" style={{ fontFamily: "'Lato', sans-serif", color: "#555555" }}>
                    The HomeLane franchise team will connect with you shortly.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {!submitted && (
              <p className="mt-4 text-[11px] leading-[1.5] text-center" style={{ fontFamily: "'Lato', sans-serif", color: "#AAAAAA" }}>
                By submitting, you agree to our{" "}
                <a href="https://www.homelane.com/privacy-policy" style={{ color: "#E71C24" }} target="_blank" rel="noopener noreferrer">privacy policy</a>
                {" "}and{" "}
                <a href="https://www.homelane.com/terms-of-use" style={{ color: "#E71C24" }} target="_blank" rel="noopener noreferrer">terms of use</a>.
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
