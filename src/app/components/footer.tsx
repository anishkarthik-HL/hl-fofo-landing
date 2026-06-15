import { Mail, Phone, MapPin } from "lucide-react";

const footerLinks = [
  {
    title: "Company",
    links: [
      { label: "About HomeLane", href: "#" },
      // { label: "Careers", href: "#" },
      { label: "Press & Media", href: "#" },
      // { label: "Contact Us", href: "#" },
    ],
  },
  {
    title: "Franchise",
    links: [
      { label: "Why Partner?", href: "#opportunity" },
      { label: "Franchise Model", href: "#model" },
      { label: "How It Works", href: "#how-it-works" },
      { label: "Success Stories", href: "#stories" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Partner FAQ", href: "#" },
      // { label: "Blog", href: "#" },
      // { label: "Terms & Conditions", href: "#" },
    ],
  },
];

const scrollTo = (href: string) => {
  if (href.startsWith("#") && href.length > 1) {
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) {
      const headerHeight = 70;
      const top = el.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }
};

export function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#1A1A1A",
        fontFamily: "'Lato', sans-serif",
      }}
    >
      {/* Main Footer */}
      <div
        className="max-w-[1280px] mx-auto px-5 md:px-10 lg:px-[60px]"
        style={{ paddingTop: "60px", paddingBottom: "48px" }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <img
              src="https://super.homelane.com/hllogosvg.svg"
              alt="HomeLane"
              className="h-[32px] w-auto mb-5"
              style={{ filter: "brightness(0) invert(1)" }}
            />
            <p
              style={{
                fontSize: "14px",
                lineHeight: "22px",
                fontWeight: 400,
                color: "#999999",
                maxWidth: "320px",
                marginBottom: "24px",
              }}
            >
              India's leading tech-enabled home interiors brand.
              Join 600+ designers and 55,000+ happy homes in
              building the future of home interiors.
            </p>

            {/* Contact Info */}
            <div className="flex flex-col gap-3">
              <a
                href="mailto:becomeapartner@homelane.com"
                className="inline-flex items-center gap-2.5 no-underline"
                style={{
                  fontSize: "14px",
                  fontWeight: 400,
                  color: "#BBBBBB",
                  transition: "color 0.3s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#FFFFFF")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#BBBBBB")}
              >
                <Mail className="w-4 h-4" style={{ color: "#E71C24" }} />
                becomeapartner@homelane.com
              </a>
              <a
                href="tel:+918951009492"
                className="inline-flex items-center gap-2.5 no-underline"
                style={{
                  fontSize: "14px",
                  fontWeight: 400,
                  color: "#BBBBBB",
                  transition: "color 0.3s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#FFFFFF")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#BBBBBB")}
              >
                <Phone className="w-4 h-4" style={{ color: "#E71C24" }} />
                +91 89510 09492
              </a>
              <span
                className="inline-flex items-start gap-2.5"
                style={{
                  fontSize: "14px",
                  fontWeight: 400,
                  color: "#999999",
                  lineHeight: "20px",
                }}
              >
                <MapPin
                  className="w-4 h-4 shrink-0 mt-0.5"
                  style={{ color: "#E71C24" }}
                />
                Bengaluru, India
              </span>
            </div>
          </div>

          {/* Link Columns */}
          {footerLinks.map((group) => (
            <div key={group.title} className="lg:col-span-2">
              <h4
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "#FFFFFF",
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  marginBottom: "20px",
                }}
              >
                {group.title}
              </h4>
              <ul className="flex flex-col gap-3" style={{ listStyle: "none", margin: 0, padding: 0 }}>
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        if (link.href.startsWith("#") && link.href.length > 1) {
                          e.preventDefault();
                          scrollTo(link.href);
                        }
                      }}
                      className="no-underline"
                      style={{
                        fontSize: "14px",
                        fontWeight: 400,
                        color: "#999999",
                        transition: "color 0.3s ease",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#FFFFFF")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "#999999")}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* CTA Column */}
          {/* <div className="lg:col-span-2">
            <h4
              style={{
                fontSize: "13px",
                fontWeight: 700,
                color: "#FFFFFF",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                marginBottom: "20px",
              }}
            >
              Get Started
            </h4>
            <p
              style={{
                fontSize: "14px",
                lineHeight: "22px",
                fontWeight: 400,
                color: "#999999",
                marginBottom: "20px",
              }}
            >
              Ready to explore franchise opportunities with HomeLane?
            </p>
            <button
              onClick={() => {
                window.dispatchEvent(new CustomEvent("open-partner-quiz"));
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[5px] cursor-pointer"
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
              Partner with HomeLane
            </button>
          </div> */}
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        style={{
          borderTop: "1px solid #2A2A2A",
        }}
      >
        <div
          className="max-w-[1280px] mx-auto px-5 md:px-10 lg:px-[60px] flex flex-col md:flex-row items-center justify-between gap-3"
          style={{ paddingTop: "20px", paddingBottom: "20px" }}
        >
          <p
            style={{
              fontSize: "13px",
              fontWeight: 400,
              color: "#666666",
              margin: 0,
            }}
          >
            Copyright &copy; {new Date().getFullYear()} Homevista Decor and Furnishings Private Limited. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a
              href="#"
              className="no-underline"
              style={{
                fontSize: "13px",
                fontWeight: 400,
                color: "#666666",
                transition: "color 0.3s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#999999")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#666666")}
            >
              Privacy Policy
            </a>
            <span style={{ color: "#333333" }}>|</span>
            <a
              href="#"
              className="no-underline"
              style={{
                fontSize: "13px",
                fontWeight: 400,
                color: "#666666",
                transition: "color 0.3s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#999999")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#666666")}
            >
              Terms of Service
            </a>
            <span style={{ color: "#333333" }}>|</span>
            <a
              href="#"
              className="no-underline"
              style={{
                fontSize: "13px",
                fontWeight: 400,
                color: "#666666",
                transition: "color 0.3s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#999999")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#666666")}
            >
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
