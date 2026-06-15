import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowRight, ArrowLeft, Check, Sparkles, Send } from "lucide-react";
import { SimpleLeadForm } from "./simple-lead-form";

/**
 * STYLE A — Full-Screen Bottom-Up Lead Form Quiz
 * Triggered from header CTA or sticky bottom bar.
 * Full-screen overlay with quiz questions + personalized recommendations + contact capture.
 */

interface QuizQuestion {
  id: string;
  question: string;
  options: { label: string; value: string; emoji: string }[];
  type: "single" | "multi";
}

const quizSteps: QuizQuestion[] = [
  {
    id: "background",
    question: "What best describes your professional background?",
    type: "single",
    options: [
      { label: "Interior Designer", value: "designer", emoji: "🎨" },
      { label: "Architect", value: "architect", emoji: "📐" },
      { label: "Contractor / Builder", value: "contractor", emoji: "🏗️" },
      { label: "Business Owner (other industry)", value: "business", emoji: "💼" },
      { label: "None of the above", value: "other", emoji: "🤷" },
    ],
  },
  {
    id: "frustration",
    question: "What's your biggest challenge right now?",
    type: "single",
    options: [
      { label: "Inconsistent revenue / feast-or-famine cycle", value: "revenue", emoji: "📉" },
      { label: "Can't scale — stuck doing everything myself", value: "scale", emoji: "😩" },
      { label: "No brand power — hard to win trust", value: "brand", emoji: "🏷️" },
      { label: "Operational chaos — no systems", value: "ops", emoji: "🔧" },
      { label: "I'm looking for a new opportunity", value: "new", emoji: "🚀" },
    ],
  },
  {
    id: "investment",
    question: "What's your comfortable investment range?",
    type: "single",
    options: [
      { label: "Under ₹25 Lakhs", value: "under25", emoji: "💵" },
      { label: "₹25L – ₹50L", value: "25to50", emoji: "💰" },
      { label: "₹50L – ₹1 Crore", value: "50to1cr", emoji: "🏦" },
      { label: "₹1Cr – ₹1.5Cr", value: "1to1.5cr", emoji: "💎" },
      { label: "Above ₹1.5 Crore", value: "above1.5cr", emoji: "🏆" },
    ],
  },
  {
    id: "timeline",
    question: "When are you looking to start?",
    type: "single",
    options: [
      { label: "Immediately — I'm ready", value: "now", emoji: "⚡" },
      { label: "Within 3 months", value: "3months", emoji: "📅" },
      { label: "Within 6 months", value: "6months", emoji: "🗓️" },
      { label: "Just exploring for now", value: "exploring", emoji: "🔍" },
    ],
  },
];

// Generate personalized recommendations based on answers
function getRecommendations(answers: Record<string, string>): string[] {
  const recs: string[] = [];
  
  // Background-based recommendation
  if (answers.background === "designer") {
    recs.push("Based on your background in interior design, the FOFO model may suit your hands-on experience");
  } else if (answers.background === "architect") {
    recs.push("Based on your background in architecture, the FOFO model may suit your hands-on experience");
  } else if (answers.background === "contractor") {
    recs.push("Your construction background gives you operational insight—we'll discuss how to leverage that in a HomeLane studio");
  } else if (answers.background === "business") {
    recs.push("Your business ownership experience positions you well—we'll explore both FOFO and FOCO models on your call");
  } else {
    recs.push("We'll walk you through the full franchise model and find the best fit for your goals");
  }

  // Investment-based recommendation
  if (answers.investment === "25to50") {
    recs.push("Given your investment range, we'll walk you through expected timelines to profitability");
  } else if (answers.investment === "50to1cr" || answers.investment === "1to1.5cr") {
    recs.push("Your investment range opens up premium location opportunities—our team will share specifics on your call");
  } else if (answers.investment === "above1.5cr") {
    recs.push("With your investment capacity, we can explore multi-studio expansion strategies");
  } else {
    recs.push("We'll discuss flexible investment options that align with your budget");
  }

  // Timeline-based recommendation
  if (answers.timeline === "now") {
    recs.push("We have active studio opportunities available—our team will share immediate next steps");
  } else if (answers.timeline === "3months") {
    recs.push("We'll outline the complete onboarding timeline so you can plan your launch");
  } else {
    recs.push("We'll provide you with all the information to make an informed decision at your own pace");
  }

  return recs.slice(0, 3); // Return max 3 recommendations
}

export function RequirementsStyleA() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [contactInfo, setContactInfo] = useState({ name: "", phone: "", city: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [hasScrolledPastHero, setHasScrolledPastHero] = useState(false);

  const totalSteps = quizSteps.length;
  const isComplete = isSubmitted;
  const recommendations = getRecommendations(answers);

  // Listen for external open trigger (from header CTA)
  useEffect(() => {
    const handleOpenQuiz = () => {
      console.log("Quiz open event received!");
      setDismissed(false);
      setIsOpen(true);
    };
    window.addEventListener("open-partner-quiz", handleOpenQuiz);
    return () => window.removeEventListener("open-partner-quiz", handleOpenQuiz);
  }, []);

  // Track scroll position to show sticky bar after hero section
  useEffect(() => {
    const handleScroll = () => {
      // Show bar after scrolling past "Choose the Model That Fits Your Vision" section
      const modelSection = document.getElementById('model');
      if (modelSection) {
        const rect = modelSection.getBoundingClientRect();
        // Show bar when the section has scrolled past the top of viewport
        const scrolled = rect.top < 0;
        setHasScrolledPastHero(scrolled);
      } else {
        // Fallback: Show bar after scrolling 50vh if section not found
        const scrolled = window.scrollY > window.innerHeight * 0.5;
        setHasScrolledPastHero(scrolled);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial state

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeQuiz = useCallback(() => {
    setIsOpen(false);
    setDismissed(true);
  }, []);

  const resetQuiz = useCallback(() => {
    setCurrentStep(0);
    setAnswers({});
    setContactInfo({ name: "", phone: "", city: "" });
    setIsSubmitted(false);
  }, []);

  const selectOption = (value: string) => {
    const currentQ = quizSteps[currentStep];
    setAnswers((prev) => ({ ...prev, [currentQ.id]: value }));
    
    // Auto-advance after selection
    setTimeout(() => {
      if (currentStep < totalSteps - 1) {
        setCurrentStep((s) => s + 1);
      } else {
        // Show results with recommendations
        setIsSubmitted(true);
      }
    }, 180);
  };

  const goBack = () => {
    if (currentStep > 0) setCurrentStep((s) => s - 1);
  };

  const currentQ = quizSteps[currentStep];
  const selectedValue = answers[currentQ?.id];

  return (
    <>
      {/* === STICKY BOTTOM BAR (mobile-friendly CTA) === */}
      <AnimatePresence>
        {!dismissed && !isOpen && hasScrolledPastHero && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-0 left-0 right-0 z-[9999] shadow-[0_-4px_24px_rgba(0,0,0,0.12)]"
            style={{ backgroundColor: "#FFFFFF" }}
          >
            <div className="max-w-[1280px] mx-auto px-5 md:px-10 lg:px-[60px] py-4 md:py-5">
              <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
                <div className="flex-1 text-center sm:text-left">
                  <p
                    className="text-[15px] md:text-[16px] leading-[1.3] mb-1"
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontWeight: 600,
                      color: "#222222",
                    }}
                  >
                    Not sure where to start?
                  </p>
                  <p
                    className="text-[13px] md:text-[14px] leading-[1.3]"
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontWeight: 400,
                      color: "#666666",
                    }}
                  >
                    Answer 4 quick questions — takes 30 seconds
                  </p>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    onClick={() => setIsOpen(true)}
                    className="flex-1 sm:flex-none px-6 md:px-8 py-3.5 rounded-[8px] inline-flex items-center justify-center gap-2 cursor-pointer active:scale-[0.97] active:brightness-[0.88] transition-all duration-200 whitespace-nowrap"
                    style={{
                      backgroundColor: "#E71C24",
                      color: "#FFFFFF",
                      fontFamily: "'Lato', sans-serif",
                      fontSize: "15px",
                      fontWeight: 700,
                      border: "none",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#C91820")}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#E71C24")}
                  >
                    Start Quick Quiz
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* === FULL-SCREEN QUIZ OVERLAY === */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[10000] flex flex-col"
            style={{ backgroundColor: "#FFFFFF" }}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 32 }}
          >
            {/* Top bar */}
            <div
              className="shrink-0 flex items-center justify-between px-5 md:px-10 lg:px-[60px] h-[60px] md:h-[70px]"
              style={{ borderBottom: "1px solid #F0F0F0" }}
            >
              {/* Left: Logo + quiz label */}
              <div className="flex items-center gap-4">
                <svg
                  width="120"
                  height="24"
                  viewBox="0 0 160 32"
                  fill="none"
                  className="md:w-[130px] md:h-[26px]"
                >
                  <path d="M8 14L16 8L24 14V26H8V14Z" fill="#E71C24" />
                  <path d="M12 26V18H20V26" fill="#FFFFFF" />
                  <text
                    x="32"
                    y="22"
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontSize: "20px",
                      fontWeight: 700,
                      fill: "#E71C24",
                    }}
                  >
                    HomeLane
                  </text>
                </svg>
                <div
                  className="hidden sm:block h-5 w-px"
                  style={{ backgroundColor: "#E0E0E0" }}
                />
                <span
                  className="hidden sm:block text-[13px]"
                  style={{ fontFamily: "'Lato', sans-serif", fontWeight: 500, color: "#999" }}
                >
                  Personalise Your Call
                </span>
              </div>

              {/* Right: Step counter + close */}
              <div className="flex items-center gap-4">
                {!isComplete && (
                  <span
                    className="text-[13px] hidden sm:block"
                    style={{ fontFamily: "'Lato', sans-serif", fontWeight: 500, color: "#BBB" }}
                  >
                    Question {currentStep + 1} of {totalSteps}
                  </span>
                )}
                <button
                  onClick={closeQuiz}
                  className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
                  style={{
                    backgroundColor: "#F5F5F5",
                    border: "none",
                    transition: "background-color 0.2s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#EEEEEE")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#F5F5F5")}
                >
                  <X className="w-4 h-4" style={{ color: "#666" }} />
                </button>
              </div>
            </div>

            {/* Progress bar */}
            {!isComplete && (
              <div className="h-[3px] shrink-0" style={{ backgroundColor: "#F0F0F0" }}>
                <motion.div
                  className="h-full"
                  style={{ backgroundColor: "#E71C24" }}
                  initial={{ width: "0%" }}
                  animate={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />
              </div>
            )}

            {/* Main content area */}
            <div className="flex-1 overflow-y-auto">
              <div className="max-w-[1080px] mx-auto px-5 md:px-8 py-8 md:py-16">
                <AnimatePresence mode="wait">
                  {/* === Quiz Questions === */}
                  {!isComplete && (
                    <motion.div
                      key={`q-${currentStep}`}
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -40 }}
                      transition={{ duration: 0.3 }}
                      className="max-w-[520px] mx-auto"
                    >
                      <p
                        className="text-[13px] uppercase tracking-wider mb-3"
                        style={{
                          fontFamily: "'Lato', sans-serif",
                          fontWeight: 700,
                          color: "#E71C24",
                          letterSpacing: "0.08em",
                        }}
                      >
                        Question {currentStep + 1}
                      </p>
                      <h2
                        className="text-[24px] md:text-[32px] leading-[1.2] mb-8"
                        style={{
                          fontFamily: "'Lato', sans-serif",
                          fontWeight: 700,
                          color: "#222",
                        }}
                      >
                        {currentQ.question}
                      </h2>

                      <div className="space-y-3">
                        {currentQ.options.map((opt) => {
                          const isSelected = selectedValue === opt.value;
                          return (
                            <button
                              key={opt.value}
                              onClick={() => selectOption(opt.value)}
                              className="w-full text-left px-5 py-4 rounded-[12px] cursor-pointer transition-all duration-200 active:scale-[0.98]"
                              style={{
                                backgroundColor: isSelected ? "#FEF7F7" : "#FAFAFA",
                                border: isSelected ? "2px solid #E71C24" : "2px solid transparent",
                                fontFamily: "'Lato', sans-serif",
                                fontSize: "16px",
                                fontWeight: 500,
                                color: isSelected ? "#E71C24" : "#333",
                              }}
                              onMouseEnter={(e) => {
                                if (!isSelected) {
                                  e.currentTarget.style.backgroundColor = "#F5F5F5";
                                  e.currentTarget.style.borderColor = "#DDDDDD";
                                }
                              }}
                              onMouseLeave={(e) => {
                                if (!isSelected) {
                                  e.currentTarget.style.backgroundColor = "#FAFAFA";
                                  e.currentTarget.style.borderColor = "transparent";
                                }
                              }}
                            >
                              <span className="mr-3">{opt.emoji}</span>
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}

                  {/* === Results Screen with Recommendations + Lead Form === */}
                  {isComplete && (
                    <motion.div
                      key="results"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="py-8 md:py-8"
                    >
                      <h2
                        className="text-[28px] md:text-[36px] leading-[1.2] mb-10 text-center"
                        style={{
                          fontFamily: "'Lato', sans-serif",
                          fontWeight: 700,
                          color: "#222",
                        }}
                      >
                        Here's What We'd Recommend for Your Call
                      </h2>

                      {/* Two-column layout: Cards left, Form right (desktop only) */}
                      <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-start">
                        {/* LEFT: Recommendations */}
                        <div className="flex-1 space-y-4">
                          {recommendations.map((rec, idx) => (
                            <motion.div
                              key={idx}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.2 + idx * 0.1, duration: 0.4 }}
                              className="flex items-start gap-3 p-4 rounded-[12px]"
                              style={{ backgroundColor: "#F0FDF4", border: "1px solid #D1FAE5" }}
                            >
                              <Check
                                className="w-5 h-5 shrink-0 mt-0.5"
                                style={{ color: "#059669" }}
                                strokeWidth={2.5}
                              />
                              <p
                                className="text-[15px] md:text-[16px] leading-[1.5]"
                                style={{
                                  fontFamily: "'Lato', sans-serif",
                                  fontWeight: 400,
                                  color: "#333",
                                }}
                              >
                                {rec}
                              </p>
                            </motion.div>
                          ))}
                        </div>

                        {/* RIGHT: Lead Form */}
                        <motion.div
                          className="w-full lg:w-[420px] lg:shrink-0"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.5, duration: 0.5 }}
                        >
                          <SimpleLeadForm />
                        </motion.div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Bottom action bar */}
            {!isComplete && (
              <div
                className="shrink-0 px-5 md:px-0"
                style={{ borderTop: "1px solid #F0F0F0", backgroundColor: "#FAFAFA" }}
              >
                <div className="max-w-[520px] mx-auto flex items-center gap-3 py-4 md:py-5">
                  {currentStep > 0 && (
                    <button
                      onClick={goBack}
                      className="w-11 h-11 rounded-full flex items-center justify-center cursor-pointer shrink-0"
                      style={{
                        backgroundColor: "#FFFFFF",
                        border: "1px solid #DDD",
                        transition: "all 0.2s ease",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#BBB")}
                      onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#DDD")}
                    >
                      <ArrowLeft className="w-4 h-4" style={{ color: "#666" }} />
                    </button>
                  )}
                  <div className="flex-1 text-center">
                    <p
                      className="text-[13px]"
                      style={{
                        fontFamily: "'Lato', sans-serif",
                        fontWeight: 400,
                        color: "#999",
                      }}
                    >
                      Select an option to continue
                    </p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}