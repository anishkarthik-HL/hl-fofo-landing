import { TwoStepLeadForm } from "./two-step-lead-form";
import { motion } from "motion/react";

export function MidPageTwoStepForm() {
  return (
    <section
      className="py-16 md:py-20 lg:py-[100px]"
      style={{ backgroundColor: "#F5F5F5" }}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 lg:px-[60px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start">
          {/* Left Column - Nudge Text (Desktop) */}
          <motion.div
            className="hidden lg:block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="text-[32px] md:text-[36px] leading-[1.2] mb-4"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontWeight: 700,
                color: "#222222",
              }}
            >
              Let's talk
            </h2>
            <p
              className="text-[17px] md:text-[18px] leading-[1.6] mb-10"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontWeight: 400,
                color: "#555555",
              }}
            >
              Fill the form below. Our partnership team will be
              in touch. No pressure, just a conversation to see
              if we're the right fit.
            </p>

            {/* Stats — 2-col grid to stay within form height */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-5">
              {[
                { value: "₹4Cr+", label: "Average partner annual revenue", delay: 0.1 },
                { value: "300%", label: "Return on Investment in 3 years", delay: 0.2 },
                { value: "12–18", label: "Months to break even", delay: 0.3 },
                { value: "₹25 L+", label: "What it takes to set up the studio", delay: 0.4 },
                { value: "500–1,000", label: "Sq ft for your studio space", delay: 0.5 },
              ].map((stat) => (
                <motion.div
                  key={stat.value}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: stat.delay }}
                >
                  <div
                    className="text-[28px] md:text-[32px] leading-[1] mb-1"
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontWeight: 700,
                      color: "#E71C24",
                    }}
                  >
                    {stat.value}
                  </div>
                  <p
                    className="text-[12px] md:text-[13px] leading-[1.4]"
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontWeight: 400,
                      color: "#666666",
                    }}
                  >
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Mobile Nudge Text */}
          <motion.div
            className="lg:hidden mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="text-[24px] leading-[1.2] mb-2"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontWeight: 700,
                color: "#222222",
              }}
            >
              Let's talk
            </h2>
            <p
              className="text-[14px] leading-[1.5] mb-5"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontWeight: 400,
                color: "#666666",
              }}
            >
              Fill the form below. Our partnership team will be in touch. No pressure, just a conversation to see if we're the right fit.
            </p>
            {/* Mobile stats — 2×3 grid */}
            <div className="grid grid-cols-2 gap-x-5 gap-y-4 p-4 rounded-xl" style={{ backgroundColor: "#FFFFFF", border: "1px solid #EEEEEE" }}>
              {[
                { value: "₹4Cr+", label: "Average partner annual revenue" },
                { value: "300%", label: "Return on Investment in 3 years" },
                { value: "12–18", label: "Months to break even" },
                { value: "₹25 L+", label: "What it takes to set up the studio" },
                { value: "500–1,000", label: "Sq ft for your studio space" },
              ].map((stat) => (
                <div key={stat.value}>
                  <div
                    className="text-[22px] leading-[1] mb-0.5"
                    style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, color: "#E71C24" }}
                  >
                    {stat.value}
                  </div>
                  <p
                    className="text-[11px] leading-[1.4]"
                    style={{ fontFamily: "'Lato', sans-serif", fontWeight: 400, color: "#666666" }}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            className="lg:p-10 lg:bg-white lg:rounded-[16px]"
            style={{
              border: "1px solid transparent",
            }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onViewportEnter={(entry) => {
              // Apply desktop styles only
              const target = entry.target as HTMLElement;
              if (window.innerWidth >= 1024) {
                target.style.borderColor = "#EEEEEE";
                target.style.boxShadow =
                  "0 4px 24px rgba(0, 0, 0, 0.08)";
              }
            }}
          >
            <TwoStepLeadForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}