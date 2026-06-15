import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

export function FranchiseModelOption2() {
  const [selectedModel, setSelectedModel] = useState<string | null>(null);

  const handleModelClick = (model: string) => {
    setSelectedModel(model);
    // Dispatch event with selected model
    window.dispatchEvent(new CustomEvent("open-floating-lead-form", { 
      detail: { franchiseModel: model } 
    }));
  };

  const handleTalkToTeam = () => {
    setSelectedModel(null);
    // Dispatch event without model pre-selection
    window.dispatchEvent(new Event("open-floating-lead-form"));
  };

  return (
    <section className="py-16 md:py-24 overflow-hidden" style={{ backgroundColor: "#FAFAFA" }}>
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 lg:px-[60px]">
        
        {/* Heading */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 
            className="text-[28px] md:text-[36px] lg:text-[42px] leading-[1.2] mb-5 md:mb-6"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 600,
              color: "#222222"
            }}
          >Choose the Model That Fits Your Vision</h2>
          <p 
            className="text-[16px] md:text-[18px] leading-[1.6] max-w-3xl mx-auto"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 400,
              color: "#555555"
            }}
          >
            We offer two partnership models — one for hands-on operators, one for investors who prefer we handle operations. Our team will walk you through which fits your goals.
          </p>
        </motion.div>

        {/* Pills */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10 md:mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* FOFO Pill */}
          <button
            onClick={() => handleModelClick("FOFO")}
            className="px-6 md:px-8 py-4 md:py-5 rounded-full border-2 w-full sm:w-auto text-center cursor-pointer transition-all duration-300 active:scale-[0.97]"
            style={{
              backgroundColor: selectedModel === "FOFO" ? "#E71C24" : "#FFFFFF",
              borderColor: selectedModel === "FOFO" ? "#E71C24" : "#DDDDDD",
            }}
            onMouseEnter={(e) => {
              if (selectedModel !== "FOFO") {
                e.currentTarget.style.backgroundColor = "#FEF7F7";
                e.currentTarget.style.borderColor = "#E71C24";
              }
            }}
            onMouseLeave={(e) => {
              if (selectedModel !== "FOFO") {
                e.currentTarget.style.backgroundColor = "#FFFFFF";
                e.currentTarget.style.borderColor = "#DDDDDD";
              }
            }}
          >
            <span
              className="text-[15px] md:text-[16px] font-semibold whitespace-nowrap"
              style={{
                fontFamily: "'Lato', sans-serif",
                color: selectedModel === "FOFO" ? "#FFFFFF" : "#222222"
              }}
            >
              FOFO — Hands-on Operations
            </span>
          </button>

          {/* FOCO Pill */}
          <button
            onClick={() => handleModelClick("FOCO")}
            className="px-6 md:px-8 py-4 md:py-5 rounded-full border-2 w-full sm:w-auto text-center cursor-pointer transition-all duration-300 active:scale-[0.97]"
            style={{
              backgroundColor: selectedModel === "FOCO" ? "#E71C24" : "#FFFFFF",
              borderColor: selectedModel === "FOCO" ? "#E71C24" : "#DDDDDD",
            }}
            onMouseEnter={(e) => {
              if (selectedModel !== "FOCO") {
                e.currentTarget.style.backgroundColor = "#FEF7F7";
                e.currentTarget.style.borderColor = "#E71C24";
              }
            }}
            onMouseLeave={(e) => {
              if (selectedModel !== "FOCO") {
                e.currentTarget.style.backgroundColor = "#FFFFFF";
                e.currentTarget.style.borderColor = "#DDDDDD";
              }
            }}
          >
            <span
              className="text-[15px] md:text-[16px] font-semibold whitespace-nowrap"
              style={{
                fontFamily: "'Lato', sans-serif",
                color: selectedModel === "FOCO" ? "#FFFFFF" : "#222222"
              }}
            >
              FOCO — Passive Investment
            </span>
          </button>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <button
            onClick={handleTalkToTeam}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-[5px] active:scale-[0.97] active:brightness-[0.88] transition-all duration-200"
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
            Talk to Our Team
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>

      </div>
    </section>
  );
}