import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface TwoStepLeadFormProps {
  onSubmit?: (data: any) => void;
  className?: string;
  franchiseModel?: string | null;
}

export function TwoStepLeadForm({ onSubmit, className = "", franchiseModel = null }: TwoStepLeadFormProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    background: "",
    investment: "",
    franchiseModel: franchiseModel || ""
  });

  const handleStep1Continue = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.phone && formData.city) {
      setStep(2);
    }
  };

  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    if (onSubmit) onSubmit(formData);
    setStep(3);
  };

  const backgroundOptions = [
    "Interior Designer",
    "Architect",
    "Contractor",
    "Business Owner",
    "Investor",
    "Exploring Opportunities"
  ];

  const investmentOptions = [
    "₹20L–₹35L",
    "₹35L–₹50L",
    "₹50L–₹75L",
    "₹75L–₹1Cr+"
  ];

  return (
    <div className={className}>
      <AnimatePresence mode="wait">
        {/* STEP 1: Contact Details — lead first */}
        {step === 1 && (
          <motion.form
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            onSubmit={handleStep1Continue}
            className="space-y-5"
          >
            <div className="text-[12px] mb-4" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 600, color: '#999999', letterSpacing: '0.5px' }}>
              STEP 1 OF 2
            </div>

            {/* Name */}
            <div>
              <input
                type="text"
                placeholder="Your full name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full px-5 py-4 rounded-[5px] border transition-colors"
                style={{ fontFamily: "'Lato', sans-serif", fontSize: "16px", fontWeight: 400, color: "#212529", backgroundColor: "#FFFFFF", borderColor: "#DDDDDD" }}
                onFocus={(e) => { e.currentTarget.style.borderColor = "#E71C24"; e.currentTarget.style.outline = "none"; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = "#DDDDDD"; }}
              />
            </div>

            {/* Phone */}
            <div>
              <input
                type="tel"
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                className="w-full px-5 py-4 rounded-[5px] border transition-colors"
                style={{ fontFamily: "'Lato', sans-serif", fontSize: "16px", fontWeight: 400, color: "#212529", backgroundColor: "#FFFFFF", borderColor: "#DDDDDD" }}
                onFocus={(e) => { e.currentTarget.style.borderColor = "#E71C24"; e.currentTarget.style.outline = "none"; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = "#DDDDDD"; }}
              />
            </div>

            {/* City */}
            <div>
              <select
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                required
                className="w-full px-5 py-4 rounded-[5px] border transition-colors appearance-none"
                style={{ fontFamily: "'Lato', sans-serif", fontSize: "16px", fontWeight: 400, color: formData.city ? "#212529" : "#999999", backgroundColor: "#FFFFFF", borderColor: "#DDDDDD", backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23999999' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 16px center", cursor: "pointer" }}
                onFocus={(e) => { e.currentTarget.style.borderColor = "#E71C24"; e.currentTarget.style.outline = "none"; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = formData.city ? "#E71C24" : "#DDDDDD"; }}
              >
                <option value="">Select your city</option>
                {["Ahmedabad","Bangalore","Bhopal","Chennai","Coimbatore","Delhi","Ghaziabad","Gurgaon","Hyderabad","Indore","Jaipur","Kochi","Kolkata","Lucknow","Mumbai","Nagpur","Noida","Patna","Pune","Surat","Thane","Vadodara","Visakhapatnam"].map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2.5 px-8 py-4 rounded-[5px] transition-all active:scale-[0.98]"
              style={{ backgroundColor: "#E71C24", color: "#FFFFFF", fontFamily: "'Lato', sans-serif", fontSize: "16px", fontWeight: 700, border: "none", cursor: "pointer", boxShadow: "0 4px 16px rgba(231, 28, 36, 0.2)" }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "#C91820"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "#E71C24"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              Next
              <ArrowRight className="w-5 h-5" />
            </button>

            <p className="text-center text-[13px] leading-[1.4] mt-3" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 400, color: "#666666" }}>
              No commitment. Our team will reach out within 24 hours.
            </p>
          </motion.form>
        )}

        {/* STEP 2: Intent — background & investment */}
        {step === 2 && (
          <motion.form
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            onSubmit={handleStep2Submit}
            className="space-y-4"
          >
            <div className="text-[12px] mb-4" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 600, color: '#999999', letterSpacing: '0.5px' }}>
              STEP 2 OF 2
            </div>

            {/* Background */}
            <div>
              <label className="block text-[14px] mb-3" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 600, color: '#555555' }}>
                What best describes your professional background?
              </label>
              <select
                value={formData.background}
                onChange={(e) => setFormData({ ...formData, background: e.target.value })}
                required
                className="w-full px-5 py-4 rounded-[5px] border transition-colors appearance-none"
                style={{ fontFamily: "'Lato', sans-serif", fontSize: "15px", fontWeight: 400, color: formData.background ? "#212529" : "#999999", backgroundColor: "#FFFFFF", borderColor: formData.background ? "#E71C24" : "#DDDDDD", backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23999999' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 16px center", cursor: "pointer" }}
                onFocus={(e) => { e.currentTarget.style.borderColor = "#E71C24"; e.currentTarget.style.outline = "none"; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = formData.background ? "#E71C24" : "#DDDDDD"; }}
              >
                <option value="" disabled>Select your background</option>
                {backgroundOptions.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            </div>

            {/* Investment */}
            <div>
              <label className="block text-[14px] mb-3" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 600, color: '#555555' }}>
                What is your comfortable investment range?
              </label>
              <select
                value={formData.investment}
                onChange={(e) => setFormData({ ...formData, investment: e.target.value })}
                required
                className="w-full px-5 py-4 rounded-[5px] border transition-colors appearance-none"
                style={{ fontFamily: "'Lato', sans-serif", fontSize: "15px", fontWeight: 400, color: formData.investment ? "#212529" : "#999999", backgroundColor: "#FFFFFF", borderColor: formData.investment ? "#E71C24" : "#DDDDDD", backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23999999' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 16px center", cursor: "pointer" }}
                onFocus={(e) => { e.currentTarget.style.borderColor = "#E71C24"; e.currentTarget.style.outline = "none"; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = formData.investment ? "#E71C24" : "#DDDDDD"; }}
              >
                <option value="" disabled>Select investment range</option>
                {investmentOptions.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2.5 px-8 py-4 rounded-[5px] transition-all active:scale-[0.98]"
              style={{ backgroundColor: "#E71C24", color: "#FFFFFF", fontFamily: "'Lato', sans-serif", fontSize: "16px", fontWeight: 700, border: "none", cursor: "pointer", boxShadow: "0 4px 16px rgba(231, 28, 36, 0.2)" }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "#C91820"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "#E71C24"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              Submit
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.form>
        )}

        {/* STEP 3: Thank You */}
        {step === 3 && (
          <motion.div
            key="thankyou"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="text-center py-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
              className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "#E7F8EE" }}
            >
              <Check className="w-8 h-8" style={{ color: "#059669" }} strokeWidth={2.5} />
            </motion.div>

            <h3
              className="text-[24px] md:text-[28px] leading-[1.2] mb-3"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontWeight: 700,
                color: "#222222"
              }}
            >
              Thank You, {formData.name.split(' ')[0]}!
            </h3>

            <p
              className="text-[15px] md:text-[16px] leading-[1.6]"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontWeight: 400,
                color: "#555555"
              }}
            >
              The HomeLane franchise team will connect with you shortly to help you understand the opportunity and see how it can work for you.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
