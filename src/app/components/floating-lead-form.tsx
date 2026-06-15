import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { TwoStepLeadForm } from "./two-step-lead-form";

export function FloatingLeadForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [franchiseModel, setFranchiseModel] = useState<string | null>(null);

  useEffect(() => {
    const handleOpen = (e: Event) => {
      setIsOpen(true);
      // Check if event has detail with franchiseModel
      if (e instanceof CustomEvent && e.detail?.franchiseModel) {
        setFranchiseModel(e.detail.franchiseModel);
      } else {
        setFranchiseModel(null);
      }
    };
    window.addEventListener("open-floating-lead-form", handleOpen as EventListener);
    return () => window.removeEventListener("open-floating-lead-form", handleOpen as EventListener);
  }, []);

  const handleSubmit = (data: any) => {
    console.log("Floating form submitted:", data);
    // Handle success
    setTimeout(() => {
      setIsOpen(false);
      setFranchiseModel(null);
    }, 1000);
  };

  const handleClose = () => {
    setIsOpen(false);
    setFranchiseModel(null);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[9998]"
            style={{ backgroundColor: "rgba(0, 0, 0, 0.4)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          />

          {/* Desktop: Bottom-right panel */}
          <motion.div
            className="hidden md:block fixed z-[9999] bottom-0 right-0 w-[460px] max-h-[90vh] overflow-y-auto"
            style={{
              backgroundColor: "#FFFFFF",
              borderTopLeftRadius: "20px",
              borderTopRightRadius: "20px",
              boxShadow: "0 -8px 40px rgba(0, 0, 0, 0.15)"
            }}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-all"
              style={{
                backgroundColor: "#F5F5F5",
                border: "none"
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#EEEEEE")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#F5F5F5")}
            >
              <X className="w-4 h-4" style={{ color: "#666" }} />
            </button>

            {/* Form Content */}
            <div className="p-8 pt-12">
              <h3
                className="text-[24px] leading-[1.2] mb-2"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 700,
                  color: "#222222"
                }}
              >
                Talk to Our Team
              </h3>
              <p
                className="text-[15px] leading-[1.5] mb-4"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 400,
                  color: "#555555"
                }}
              >
                No commitment. Just a conversation.
              </p>

              {/* Model Badge if pre-selected */}
              {franchiseModel && (
                <div
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
                  style={{
                    backgroundColor: "#FEF7F7",
                    border: "1px solid #E71C24"
                  }}
                >
                  <span
                    className="text-[13px]"
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontWeight: 600,
                      color: "#E71C24"
                    }}
                  >
                    Interested in: {franchiseModel}
                  </span>
                </div>
              )}

              <TwoStepLeadForm onSubmit={handleSubmit} franchiseModel={franchiseModel} />
            </div>
          </motion.div>

          {/* Mobile: Full-width bottom sheet */}
          <motion.div
            className="md:hidden fixed z-[9999] bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto"
            style={{
              backgroundColor: "#FFFFFF",
              borderTopLeftRadius: "20px",
              borderTopRightRadius: "20px",
              boxShadow: "0 -8px 40px rgba(0, 0, 0, 0.15)"
            }}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-all"
              style={{
                backgroundColor: "#F5F5F5",
                border: "none"
              }}
            >
              <X className="w-4 h-4" style={{ color: "#666" }} />
            </button>

            {/* Form Content */}
            <div className="p-6 pt-12">
              <h3
                className="text-[22px] leading-[1.2] mb-2"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 700,
                  color: "#222222"
                }}
              >
                Talk to Our Team
              </h3>
              <p
                className="text-[14px] leading-[1.5] mb-4"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 400,
                  color: "#555555"
                }}
              >
                No commitment. Just a conversation.
              </p>

              {/* Model Badge if pre-selected */}
              {franchiseModel && (
                <div
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
                  style={{
                    backgroundColor: "#FEF7F7",
                    border: "1px solid #E71C24"
                  }}
                >
                  <span
                    className="text-[12px]"
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontWeight: 600,
                      color: "#E71C24"
                    }}
                  >
                    Interested in: {franchiseModel}
                  </span>
                </div>
              )}

              <TwoStepLeadForm onSubmit={handleSubmit} franchiseModel={franchiseModel} />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}