import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

const SHIMMER_KEYFRAMES = `
@keyframes cta-shimmer {
  0% { transform: translateX(-100%) skewX(-15deg); }
  100% { transform: translateX(250%) skewX(-15deg); }
}
`;

const navItems: { label: string; href: string }[] = [];

const openLeadForm = () => {
  const el = document.getElementById("hero-form");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);

      const sections = navItems.map((item) => item.href.slice(1));
      let current = "";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) {
      const headerHeight = 70;
      const top = el.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top, behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className="sticky top-0 z-[1000] flex items-center justify-between px-5 md:px-10 lg:px-[60px] h-[60px] md:h-[70px]"
        style={{
          backgroundColor: "#FFFFFF",
          boxShadow: scrolled
            ? "0 1px 8px rgba(0, 0, 0, 0.08)"
            : "0 1px 3px rgba(0, 0, 0, 0.04)",
          transition: "box-shadow 0.3s ease",
        }}
      >
        {/* Logo */}
        <div className="flex items-center shrink-0">
          <img
            src="https://super.homelane.com/hllogosvg.svg"
            alt="HomeLane"
            className="cursor-pointer h-[28px] md:h-[32px] w-auto"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          />
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <button
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className="px-3.5 py-2 rounded-full cursor-pointer relative"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "13px",
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? "#E71C24" : "#555555",
                  backgroundColor: isActive ? "#FEF2F2" : "transparent",
                  border: "none",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = "#222222";
                    e.currentTarget.style.backgroundColor = "#F5F5F5";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = "#555555";
                    e.currentTarget.style.backgroundColor = "transparent";
                  }
                }}
              >
                {item.label}
              </button>
            );
          })}

          {/* CTA Button */}
          <div className="ml-3 pl-3" style={{ borderLeft: "1px solid #EEEEEE" }}>
            <style>{SHIMMER_KEYFRAMES}</style>
            <button
              onClick={openLeadForm}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[5px] cursor-pointer relative overflow-hidden"
              style={{
                backgroundColor: "#E71C24",
                color: "#FFFFFF",
                fontFamily: "'Lato', sans-serif",
                fontSize: "13px",
                fontWeight: 700,
                border: "none",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#C91820")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#E71C24")}
            >
              {/* Shimmer sweep */}
              <span
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.35) 45%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0.35) 55%, transparent 65%)",
                  animation: "cta-shimmer 3s ease-in-out infinite",
                  animationDelay: "1s",
                }}
              />
              <span className="relative z-[1] inline-flex items-center gap-1.5">
                Sign up Now <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{ border: "none", background: "none", cursor: "pointer" }}
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6" style={{ color: "#222222" }} />
          ) : (
            <Menu className="w-6 h-6" style={{ color: "#222222" }} />
          )}
        </button>
      </header>

      {/* Mobile Nav Dropdown */}
      {mobileMenuOpen && (
        <div
          className="fixed top-[60px] left-0 right-0 z-[999] md:hidden"
          style={{
            backgroundColor: "#FFFFFF",
            boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
            borderTop: "1px solid #F0F0F0",
          }}
        >
          <nav className="flex flex-col py-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <button
                  key={item.href}
                  onClick={() => scrollTo(item.href)}
                  className="text-left px-6 py-3.5 cursor-pointer"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontSize: "15px",
                    fontWeight: isActive ? 600 : 400,
                    color: isActive ? "#E71C24" : "#333333",
                    backgroundColor: isActive ? "#FEF2F2" : "transparent",
                    border: "none",
                    borderLeft: isActive
                      ? "3px solid #E71C24"
                      : "3px solid transparent",
                    transition: "all 0.2s ease",
                  }}
                >
                  {item.label}
                </button>
              );
            })}

            {/* Mobile CTA */}
            <div
              className="px-5 pt-2 pb-3"
              style={{ borderTop: "1px solid #F0F0F0", marginTop: "4px" }}
            >
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openLeadForm();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[5px] cursor-pointer"
                style={{
                  backgroundColor: "#E71C24",
                  color: "#FFFFFF",
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "15px",
                  fontWeight: 700,
                  border: "none",
                }}
              >
                Sign up Now <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </nav>
        </div>
      )}

      {/* Mobile menu backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-[998] md:hidden"
          style={{ backgroundColor: "rgba(0,0,0,0.2)" }}
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </>
  );
}