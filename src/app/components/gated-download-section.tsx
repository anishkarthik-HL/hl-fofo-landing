import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { MessageCircle, Phone, ArrowRight } from "lucide-react";

export function GatedDownloadSection() {
  return (
    <section
      id="gated-download"
      className="py-16 md:py-20 lg:py-[100px]"
      style={{ backgroundColor: "#FFFFFF" }}
    >
      <div className="max-w-[900px] mx-auto px-5 md:px-10 text-center">
        <h2
          className="text-[28px] md:text-[40px] leading-[1.2] mb-4 md:mb-6"
          style={{
            fontFamily: "'Lato', sans-serif",
            fontWeight: 700,
            color: "#222222",
          }}
        >
          Ready to have a conversation?
        </h2>
        <p
          className="text-[16px] md:text-[18px] leading-[1.65] mb-10 md:mb-12 max-w-[600px] mx-auto"
          style={{
            fontFamily: "'Lato', sans-serif",
            fontWeight: 400,
            color: "#555555",
          }}
        >
          Our franchise partnership team is available on WhatsApp and phone. No forms, no waiting — just a direct conversation.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {/* WhatsApp CTA */}
          <a
            href="https://wa.me/918951009492?text=Hi%2C%20I%27m%20interested%20in%20the%20HomeLane%20franchise%20opportunity."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-[5px] transition-all duration-200 active:scale-[0.98] w-full sm:w-auto justify-center"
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
                fontSize: "16px",
                fontWeight: 700,
                color: "#FFFFFF",
              }}
            >
              Chat on WhatsApp
            </span>
          </a>

          {/* Phone CTA */}
          <a
            href="tel:+918951009492"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-[5px] transition-all duration-200 active:scale-[0.98] w-full sm:w-auto justify-center"
            style={{
              backgroundColor: "#FFFFFF",
              border: "2px solid #E71C24",
              textDecoration: "none",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#FEF7F7";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#FFFFFF";
            }}
          >
            <Phone className="w-5 h-5 shrink-0" style={{ color: "#E71C24" }} />
            <span
              style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: "16px",
                fontWeight: 700,
                color: "#E71C24",
              }}
            >
              +91 89510 09492
            </span>
          </a>
        </div>

        <p
          className="mt-6 text-[13px]"
          style={{
            fontFamily: "'Lato', sans-serif",
            fontWeight: 400,
            color: "#AAAAAA",
          }}
        >
          Or email us at{" "}
          <a
            href="mailto:becomeapartner@homelane.com"
            style={{ color: "#E71C24", textDecoration: "none" }}
          >
            becomeapartner@homelane.com
          </a>
        </p>
      </div>
    </section>
  );
}
