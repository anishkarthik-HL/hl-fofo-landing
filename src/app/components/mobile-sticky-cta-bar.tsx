import { ArrowRight } from "lucide-react";

const WA_NUMBER = "918951009492";
const WA_MESSAGE = "Hi, I'm interested in the HomeLane franchise opportunity. Please share more details.";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" width="22" height="22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="16" fill="#25D366" />
      <path
        d="M22.5 9.5A8.94 8.94 0 0 0 16 7a8.97 8.97 0 0 0-7.77 13.44L7 25l4.68-1.23A8.95 8.95 0 0 0 16 25a8.97 8.97 0 0 0 6.5-15.5ZM16 23.5a7.44 7.44 0 0 1-3.79-1.04l-.27-.16-2.78.73.74-2.71-.18-.28A7.47 7.47 0 1 1 16 23.5Zm4.1-5.6c-.22-.11-1.31-.65-1.52-.72-.2-.07-.35-.11-.5.11-.15.22-.58.72-.71.87-.13.15-.26.17-.48.06-.22-.11-.94-.35-1.79-1.1-.66-.59-1.1-1.32-1.23-1.54-.13-.22-.01-.33.1-.44.1-.1.22-.26.33-.39.11-.13.15-.22.22-.37.07-.15.04-.28-.02-.39-.06-.11-.5-1.2-.68-1.64-.18-.43-.36-.37-.5-.38h-.43c-.15 0-.39.06-.6.28-.2.22-.78.76-.78 1.85s.8 2.15.91 2.3c.11.15 1.57 2.4 3.8 3.36.53.23.94.37 1.26.47.53.17 1.01.15 1.39.09.42-.06 1.31-.54 1.5-1.05.18-.52.18-.96.13-1.05-.06-.09-.2-.14-.42-.25Z"
        fill="#fff"
      />
    </svg>
  );
}

export function MobileStickyCtaBar() {
  const handleBarClick = () => {
    window.dispatchEvent(new Event("open-floating-lead-form"));
  };

  const handleWhatsApp = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(
      `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_MESSAGE)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <>
      {/* Always-visible WhatsApp floating button (right side, all screens) */}
      <button
        onClick={handleWhatsApp}
        className="fixed z-[9999] flex items-center justify-center rounded-full cursor-pointer"
        style={{
          right: "20px",
          bottom: "80px",
          width: "52px",
          height: "52px",
          backgroundColor: "#25D366",
          boxShadow: "0 4px 16px rgba(37, 211, 102, 0.45)",
          border: "none",
          transition: "transform 0.2s, box-shadow 0.2s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.1)";
          e.currentTarget.style.boxShadow = "0 6px 20px rgba(37,211,102,0.55)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "0 4px 16px rgba(37,211,102,0.45)";
        }}
        title="Chat on WhatsApp"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon />
      </button>

      {/* Always-visible "Talk to Us" red bar (all screens) */}
      <div
        onClick={handleBarClick}
        className="fixed bottom-0 left-0 right-0 z-[9998] cursor-pointer active:scale-[0.99] transition-transform duration-150"
        style={{
          backgroundColor: "#E71C24",
          boxShadow: "0 -2px 12px rgba(231, 28, 36, 0.3)",
        }}
      >
        <div className="px-5 py-4 flex items-center justify-between">
          <span
            className="text-[16px] leading-[1.3]"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            Talk to Us
          </span>
          <ArrowRight className="w-5 h-5" style={{ color: "#FFFFFF" }} strokeWidth={2.5} />
        </div>
      </div>
    </>
  );
}
