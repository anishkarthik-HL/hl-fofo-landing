import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SimpleLeadFormProps {
  className?: string;
  answers?: Record<string, string>;
}

export function SimpleLeadForm({ className = "", answers = {} }: SimpleLeadFormProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    background: "",
    investment: "",
    ...answers
  });
  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    city: ""
  });

  // Top 10+ cities in India
  const cities = [
    "Mumbai",
    "Delhi",
    "Bangalore",
    "Hyderabad",
    "Chennai",
    "Kolkata",
    "Pune",
    "Ahmedabad",
    "Jaipur",
    "Surat",
    "Lucknow",
    "Kanpur",
    "Nagpur",
    "Indore",
    "Thane",
    "Bhopal",
    "Visakhapatnam",
    "Patna",
    "Vadodara",
    "Ghaziabad"
  ];

  const validateName = (name: string): string => {
    if (!name.trim()) {
      return "Name is required";
    }
    if (name.trim().length < 2) {
      return "Name must be at least 2 characters";
    }
    if (!/^[a-zA-Z\s]+$/.test(name)) {
      return "Name should only contain letters";
    }
    return "";
  };

  const validatePhone = (phone: string): string => {
    if (!phone.trim()) {
      return "Phone number is required";
    }
    // Remove all non-digit characters for validation
    const digitsOnly = phone.replace(/\D/g, "");
    
    if (digitsOnly.length !== 10) {
      return "Phone number must be exactly 10 digits";
    }
    if (!/^[6-9]/.test(digitsOnly)) {
      return "Phone number must start with 6, 7, 8, or 9";
    }
    return "";
  };

  const handleStep1Continue = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all fields
    const nameError = validateName(formData.name);
    const phoneError = validatePhone(formData.phone);
    const cityError = !formData.city ? "Please select a city" : "";

    setErrors({
      name: nameError,
      phone: phoneError,
      city: cityError
    });

    // Only proceed if no errors
    if (!nameError && !phoneError && !cityError) {
      setStep(2);
    }
  };

  const handlePhoneChange = (value: string) => {
    // Allow only digits and limit to 10
    const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
    setFormData({ ...formData, phone: digitsOnly });
    // Clear error when user starts typing
    if (errors.phone) {
      setErrors({ ...errors, phone: "" });
    }
  };

  const handleNameChange = (value: string) => {
    setFormData({ ...formData, name: value });
    // Clear error when user starts typing
    if (errors.name) {
      setErrors({ ...errors, name: "" });
    }
  };

  const handleCityChange = (value: string) => {
    setFormData({ ...formData, city: value });
    // Clear error when user selects
    if (errors.city) {
      setErrors({ ...errors, city: "" });
    }
  };

  const handleStep2Continue = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.background) {
      setStep(3);
    }
  };

  const handleStep3Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.investment) {
      console.log("Form submitted:", formData);
      setStep(4); // Show thank you
    }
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
        {/* STEP 1: Contact Info */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Heading */}
            <h3
              className="text-[20px] md:text-[24px] leading-[1.2] mb-2"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontWeight: 600,
                color: "#222222"
              }}
            >
              Talk to Our Team
            </h3>
            <p
              className="text-[14px] md:text-[16px] leading-[1.5] mb-6"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontWeight: 400,
                color: "#555555"
              }}
            >
              No commitment. Just a conversation.
            </p>

            {/* Form */}
            <form onSubmit={handleStep1Continue} className="space-y-4">
              {/* Name Field */}
              <div>
                <input
                  type="text"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  required
                  className="w-full px-5 py-4 rounded-[5px] border transition-colors"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontSize: "16px",
                    fontWeight: 400,
                    color: "#212529",
                    backgroundColor: "#FFFFFF",
                    borderColor: "#DDDDDD"
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "#E71C24";
                    e.currentTarget.style.outline = "none";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "#DDDDDD";
                  }}
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>

              {/* Phone Field */}
              <div>
                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  required
                  className="w-full px-5 py-4 rounded-[5px] border transition-colors"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontSize: "16px",
                    fontWeight: 400,
                    color: "#212529",
                    backgroundColor: "#FFFFFF",
                    borderColor: "#DDDDDD"
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "#E71C24";
                    e.currentTarget.style.outline = "none";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "#DDDDDD";
                  }}
                />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>

              {/* City Field */}
              <div>
                <select
                  value={formData.city}
                  onChange={(e) => handleCityChange(e.target.value)}
                  required
                  className="w-full px-5 py-4 rounded-[5px] border transition-colors"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontSize: "16px",
                    fontWeight: 400,
                    color: "#212529",
                    backgroundColor: "#FFFFFF",
                    borderColor: "#DDDDDD"
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "#E71C24";
                    e.currentTarget.style.outline = "none";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "#DDDDDD";
                  }}
                >
                  <option value="">Select your city</option>
                  {cities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
                {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
              </div>

              {/* Continue Button */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2.5 px-8 py-4 rounded-[5px] transition-all active:scale-[0.98]"
                style={{
                  backgroundColor: "#E71C24",
                  color: "#FFFFFF",
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "16px",
                  fontWeight: 700,
                  border: "none",
                  cursor: "pointer",
                  boxShadow: "0 4px 16px rgba(231, 28, 36, 0.2)"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#C91820";
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 6px 24px rgba(231, 28, 36, 0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#E71C24";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 4px 16px rgba(231, 28, 36, 0.2)";
                }}
              >
                Next
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        )}

        {/* STEP 2: Professional Background */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <form onSubmit={handleStep2Continue} className="space-y-5">
              <div>
                <label
                  className="block text-[14px] mb-3"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 600,
                    color: "#555555"
                  }}
                >
                  What best describes your professional background?
                </label>
                <div className="space-y-2">
                  {backgroundOptions.map((option) => (
                    <label
                      key={option}
                      className="flex items-center gap-3 px-4 py-3 rounded-[5px] border cursor-pointer transition-all"
                      style={{
                        borderColor: formData.background === option ? "#E71C24" : "#DDDDDD",
                        backgroundColor: formData.background === option ? "#FEF7F7" : "#FFFFFF"
                      }}
                    >
                      <input
                        type="radio"
                        name="background"
                        value={option}
                        checked={formData.background === option}
                        onChange={(e) => setFormData({ ...formData, background: e.target.value })}
                        required
                        className="w-4 h-4"
                        style={{ accentColor: "#E71C24" }}
                      />
                      <span
                        style={{
                          fontFamily: "'Lato', sans-serif",
                          fontSize: "15px",
                          fontWeight: 400,
                          color: formData.background === option ? "#E71C24" : "#212529"
                        }}
                      >
                        {option}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2.5 px-8 py-4 rounded-[5px] transition-all active:scale-[0.98]"
                style={{
                  backgroundColor: "#E71C24",
                  color: "#FFFFFF",
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "16px",
                  fontWeight: 700,
                  border: "none",
                  cursor: "pointer",
                  boxShadow: "0 4px 16px rgba(231, 28, 36, 0.2)"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#C91820";
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 6px 24px rgba(231, 28, 36, 0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#E71C24";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 4px 16px rgba(231, 28, 36, 0.2)";
                }}
              >
                Next
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        )}

        {/* STEP 3: Investment Range */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <form onSubmit={handleStep3Submit} className="space-y-5">
              <div>
                <label
                  className="block text-[14px] mb-3"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 600,
                    color: "#555555"
                  }}
                >
                  What is your comfortable investment range?
                </label>
                <div className="space-y-2">
                  {investmentOptions.map((option) => (
                    <label
                      key={option}
                      className="flex items-center gap-3 px-4 py-3 rounded-[5px] border cursor-pointer transition-all"
                      style={{
                        borderColor: formData.investment === option ? "#E71C24" : "#DDDDDD",
                        backgroundColor: formData.investment === option ? "#FEF7F7" : "#FFFFFF"
                      }}
                    >
                      <input
                        type="radio"
                        name="investment"
                        value={option}
                        checked={formData.investment === option}
                        onChange={(e) => setFormData({ ...formData, investment: e.target.value })}
                        required
                        className="w-4 h-4"
                        style={{ accentColor: "#E71C24" }}
                      />
                      <span
                        style={{
                          fontFamily: "'Lato', sans-serif",
                          fontSize: "15px",
                          fontWeight: 400,
                          color: formData.investment === option ? "#E71C24" : "#212529"
                        }}
                      >
                        {option}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2.5 px-8 py-4 rounded-[5px] transition-all active:scale-[0.98]"
                style={{
                  backgroundColor: "#E71C24",
                  color: "#FFFFFF",
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "16px",
                  fontWeight: 700,
                  border: "none",
                  cursor: "pointer",
                  boxShadow: "0 4px 16px rgba(231, 28, 36, 0.2)"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#C91820";
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 6px 24px rgba(231, 28, 36, 0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#E71C24";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 4px 16px rgba(231, 28, 36, 0.2)";
                }}
              >
                Book My Call
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        )}

        {/* STEP 4: Thank You */}
        {step === 4 && (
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
              className="text-[15px] md:text-[16px] leading-[1.6] mb-2"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontWeight: 400,
                color: "#555555"
              }}
            >
              We've received your information.
            </p>

            <p
              className="text-[15px] md:text-[16px] leading-[1.6]"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontWeight: 400,
                color: "#555555"
              }}
            >
              Our team will reach out within <span style={{ fontWeight: 600, color: "#E71C24" }}>24 hours</span> to discuss the best franchise model for you.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}