import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import { ArrowLeft, Check, Phone, MessageCircle } from "lucide-react";

const quizSteps = [
  {
    id: "background",
    question: "What best describes your professional background?",
    options: [
      { label: "Interior Designer", value: "designer" },
      { label: "Architect", value: "architect" },
      { label: "Contractor / Builder", value: "contractor" },
      { label: "Business Owner", value: "business" },
      { label: "Other", value: "other" },
    ],
  },
  {
    id: "investment",
    question: "What's your comfortable investment range?",
    options: [
      { label: "Under ₹25 Lakh", value: "under25" },
      { label: "₹25L – ₹50L", value: "25to50" },
      { label: "₹50L – ₹1 Crore", value: "50to1cr" },
      { label: "Above ₹1 Crore", value: "above1cr" },
    ],
  },
  {
    id: "timeline",
    question: "When are you looking to start?",
    options: [
      { label: "Immediately — I'm ready", value: "now" },
      { label: "Within 3 months", value: "3months" },
      { label: "Within 6 months", value: "6months" },
      { label: "Just exploring for now", value: "exploring" },
    ],
  },
];

export function PartnerFitSection() {
  const sectionRef = useRef(null);
  const sectionInView = useInView(sectionRef, { once: true, margin: "-80px" });

  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const totalSteps = quizSteps.length;
  const currentQ = quizSteps[currentStep];
  const selectedValue = answers[currentQ?.id];

  const selectOption = (value: string) => {
    setAnswers((prev) => ({ ...prev, [currentQ.id]: value }));
    setTimeout(() => {
      if (currentStep < totalSteps - 1) {
        setCurrentStep((s) => s + 1);
      } else {
        setSubmitted(true);
      }
    }, 180);
  };

  const goBack = () => {
    if (currentStep > 0) setCurrentStep((s) => s - 1);
  };

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-20 lg:py-[100px]"
      style={{ backgroundColor: "#FAFAFA" }}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 lg:px-[60px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-start">
          {/* Left Column — Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={sectionInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-[80px]"
          >
            <h2
              className="text-[28px] md:text-[36px] lg:text-[42px] leading-[1.15] mb-5"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontWeight: 700,
                color: "#222222",
              }}
            >
              Is HomeLane the right fit for you?
            </h2>
            <p
              className="text-[16px] md:text-[18px] leading-[1.65]"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontWeight: 400,
                color: "#555555",
              }}
            >
              Answer 3 quick questions so our partnership team can have the right conversation with you.
            </p>
          </motion.div>

          {/* Right Column — Inline Quiz */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={sectionInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div
              className="p-6 md:p-10 rounded-[16px]"
              style={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #EEEEEE",
                boxShadow: "0 4px 24px rgba(0, 0, 0, 0.06)",
              }}
            >
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.div
                    key={`step-${currentStep}`}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.25 }}
                  >
                    {/* Progress */}
                    <div className="flex items-center justify-between mb-6">
                      <span
                        className="text-[13px] uppercase tracking-wider"
                        style={{
                          fontFamily: "'Lato', sans-serif",
                          fontWeight: 700,
                          color: "#E71C24",
                          letterSpacing: "0.08em",
                        }}
                      >
                        {currentStep + 1}/{totalSteps}
                      </span>
                      <div className="flex gap-1.5">
                        {quizSteps.map((_, i) => (
                          <div
                            key={i}
                            className="h-1.5 rounded-full transition-all duration-300"
                            style={{
                              width: i <= currentStep ? "28px" : "8px",
                              backgroundColor: i <= currentStep ? "#E71C24" : "#EEEEEE",
                            }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Question */}
                    <h3
                      className="text-[18px] md:text-[22px] leading-[1.3] mb-6"
                      style={{
                        fontFamily: "'Lato', sans-serif",
                        fontWeight: 700,
                        color: "#222222",
                      }}
                    >
                      {currentQ.question}
                    </h3>

                    {/* Options */}
                    <div className="space-y-3 mb-6">
                      {currentQ.options.map((opt) => {
                        const isSelected = selectedValue === opt.value;
                        return (
                          <button
                            key={opt.value}
                            onClick={() => selectOption(opt.value)}
                            className="w-full text-left px-5 py-4 rounded-[10px] cursor-pointer transition-all duration-200 active:scale-[0.98]"
                            style={{
                              backgroundColor: isSelected ? "#FEF7F7" : "#FAFAFA",
                              border: isSelected ? "2px solid #E71C24" : "2px solid #EEEEEE",
                              fontFamily: "'Lato', sans-serif",
                              fontSize: "15px",
                              fontWeight: 500,
                              color: isSelected ? "#E71C24" : "#333333",
                            }}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>

                    {/* Back button */}
                    {currentStep > 0 && (
                      <button
                        onClick={goBack}
                        className="flex items-center gap-1.5 cursor-pointer"
                        style={{
                          background: "none",
                          border: "none",
                          fontFamily: "'Lato', sans-serif",
                          fontSize: "14px",
                          fontWeight: 500,
                          color: "#999999",
                        }}
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        Back
                      </button>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center mb-5"
                      style={{ backgroundColor: "#F0FDF4" }}
                    >
                      <Check className="w-6 h-6" style={{ color: "#059669" }} strokeWidth={2.5} />
                    </div>

                    <h3
                      className="text-[20px] md:text-[24px] leading-[1.3] mb-3"
                      style={{
                        fontFamily: "'Lato', sans-serif",
                        fontWeight: 700,
                        color: "#222222",
                      }}
                    >
                      Thanks! Our team will reach out shortly.
                    </h3>

                    <p
                      className="text-[15px] leading-[1.6] mb-8"
                      style={{
                        fontFamily: "'Lato', sans-serif",
                        fontWeight: 400,
                        color: "#555555",
                      }}
                    >
                      Want to connect right away? Reach our franchise partnership team directly.
                    </p>

                    <div className="space-y-3">
                      <a
                        href="https://wa.me/918951009492?text=Hi%2C%20I%27m%20interested%20in%20the%20HomeLane%20franchise%20opportunity."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 w-full px-5 py-4 rounded-[10px] transition-all duration-200 active:scale-[0.98]"
                        style={{
                          backgroundColor: "#25D366",
                          textDecoration: "none",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#1ebe5b")}
                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#25D366")}
                      >
                        <MessageCircle className="w-5 h-5 shrink-0" style={{ color: "#FFFFFF" }} />
                        <span
                          style={{
                            fontFamily: "'Lato', sans-serif",
                            fontSize: "15px",
                            fontWeight: 700,
                            color: "#FFFFFF",
                          }}
                        >
                          Chat on WhatsApp
                        </span>
                      </a>

                      <a
                        href="tel:+918951009492"
                        className="flex items-center gap-3 w-full px-5 py-4 rounded-[10px] transition-all duration-200 active:scale-[0.98]"
                        style={{
                          backgroundColor: "#FAFAFA",
                          border: "1px solid #EEEEEE",
                          textDecoration: "none",
                        }}
                      >
                        <Phone className="w-5 h-5 shrink-0" style={{ color: "#E71C24" }} />
                        <span
                          style={{
                            fontFamily: "'Lato', sans-serif",
                            fontSize: "15px",
                            fontWeight: 600,
                            color: "#222222",
                          }}
                        >
                          +91 89510 09492
                        </span>
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
