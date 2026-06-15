import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";

interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

const faqs: FAQ[] = [
  {
    id: "1",
    question: "What is the HomeLane franchise partnership program?",
    answer: `It's a Franchise-Owned, Franchise-Operated model where you run your own branded HomeLane interior design studio. HomeLane provides manufacturing, operational support, SpaceCraft AI design software, and local marketing support; you handle day-to-day operations and lead generation.\n\nHomeLane's franchise partnership program lets designers, architects, and entrepreneurs operate their own studio under India's leading home interiors brand. HomeLane brings the brand, factory manufacturing, operational support, SpaceCraft AI design software, local marketing support, and full onboarding and training. As the partner, you run day-to-day operations, generate leads, and own customer relationships in your city. Backed by Sequoia, Accel, and Pidilite, HomeLane has delivered 55,000+ homes across 80+ studios in 51 cities.`,
    category: "General"
  },
  {
    id: "2",
    question: "How much does it cost to open a HomeLane franchise studio in India?",
    answer: `Setup starts at ₹25 lakh. First-year cashback of up to ₹10 lakh can lower the effective investment to around ₹15 lakh.\n\nThe studio setup investment starts at ₹25 lakh, covering a 500–1,000 sq ft branded fit-out, SpaceCraft installation, and initial team hiring. Eligible partners can earn up to ₹10 lakh in performance-linked cashback in year one, bringing the effective investment to about ₹15 lakh. Cashback is performance-linked, subject to eligibility criteria; HomeLane covers the full breakdown on the intro call.`,
    category: "Investment"
  },
  {
    id: "3",
    question: "How profitable is a HomeLane interior design franchise?",
    answer: `HomeLane studios target ₹4 crore+ in annual business and a 300% ROI over three years.\n\nA HomeLane studio is built to generate ₹4 crore+ in annual business, targeting a 300% ROI over three years. These figures come from studios already operating, not projections. Profitability is supported by HomeLane's factory pricing and the SpaceCraft live-quoting system, which shortens the sales cycle and helps studios close faster.`,
    category: "Investment"
  },
  {
    id: "4",
    question: "How long does it take to break even on a HomeLane franchise investment?",
    answer: `Most HomeLane studios are designed to break even within 12 to 18 months of opening.\n\nHomeLane studios typically break even in 12 to 18 months and return capital roughly 3x over three years, based on the performance of studios already running. First-year cashback of up to ₹10 lakh reduces the effective investment, while national lead flow and SpaceCraft faster sales conversion help studios hit revenue milestones sooner. Exact economics are walked through on the partnership intro call.`,
    category: "Investment"
  },
  {
    id: "5",
    question: "Who is eligible to become a HomeLane franchise partner?",
    answer: `Designers, architects, interior-ecosystem operators, investors, and business owners are eligible. You need ₹25 lakh in capital; a design background isn't required.\n\nHomeLane partners with interior designers or architects running their own practice (at least a year in), people already in the interiors ecosystem (furniture, materials, hardware, carpentry), and investors or business owners, including those from real estate and construction. A design background isn't required, and many strong partners come from adjacent fields. What matters is the ability to lead a team, ₹25 lakh in capital, and a willingness to be hands-on in the studio daily.`,
    category: "Requirements"
  },
  {
    id: "6",
    question: "What training and onboarding support does HomeLane provide to new franchise partners?",
    answer: `HomeLane runs a structured 90-day program covering onboarding, product and sales training, platform setup, studio launch, and support on your first projects — with ongoing support beyond.\n\nOnboarding follows a structured 90-day program. In the first 30 days, you complete partner onboarding, product and sales training, and platform setup, and run your first design sessions with real customers. Days 30–60 cover setting up your experience centre, hiring and training your team, and activating marketing channels to prepare for launch. Days 60–90 focus on your first projects: signing initial deals, beginning installations, and starting revenue generation with dedicated support. Beyond 90 days, HomeLane continues to support you as you scale operations, optimise performance, and explore expansion.`,
    category: "Support"
  },
  {
    id: "7",
    question: "Do HomeLane franchise partners need to manage their own manufacturing or supply chain?",
    answer: `No. HomeLane's own factories manufacture, quality-check, and deliver every order within 45 days, backed by a 10-year warranty.\n\nPartners don't manage carpenters, finishes, or supply chains. Once a customer signs, the order goes to HomeLane's factories, which manufacture, quality-check, and deliver within 45 days, backed by a 10-year warranty. This lets partners focus on sales, design consultations, and customer relationships rather than production logistics — a core advantage over independent operators juggling fragmented contractor networks.`,
    category: "Operations"
  },
  {
    id: "8",
    question: "What interior design technology do franchise partners get access to?",
    answer: `Partners use SpaceCraft, HomeLane's 3D design software that builds a customer's space and updates pricing live during the consultation.\n\nEvery HomeLane studio runs on SpaceCraft, HomeLane's own design-and-pricing platform. Designers build a customer's kitchen or wardrobe in 3D, with cabinets, finishes, appliances, and lighting, and the price updates in real time as choices change. Customers see their finished space and exact cost within a single meeting, removing drawn-out revisions and helping close sales faster. HomeLane installs the software and trains partners during setup.`,
    category: "Technology"
  },
  {
    id: "9",
    question: "How long does it take to launch a HomeLane franchise studio?",
    answer: `About six weeks from application to opening, across four steps: apply, intro call, city-fit review, then sign and onboard.\n\nThe process takes roughly six weeks across four steps: a two-minute application, a 30-minute intro call within 48 hours, a two-to-four-week city-fit and space assessment, and two weeks of paperwork, training, and setup. After signing, HomeLane's 90-day program handles fit-out, hiring, training, and the marketing launch, so studios are operational and taking leads quickly.`,
    category: "Operations"
  },
  {
    id: "10",
    question: "In which cities can I open a HomeLane franchise studio?",
    answer: `HomeLane operates 80+ studios across 51 Indian cities and continues to add new partners, subject to a city-fit review and a protected territory for each partner.\n\nHomeLane already operates 80+ studios across 51 Indian cities, with partner-run studios in cities such as Hyderabad, Visakhapatnam, and Vijayawada. New partnerships are assessed case by case: during onboarding, HomeLane reviews your specific city, your local network, and your proposed studio space to confirm fit. Each partner receives a defined, protected territory within their city, so availability depends on whether your area is already served.`,
    category: "Territory"
  },
  {
    id: "11",
    question: "How is owning a HomeLane franchise different from running an independent interior design business?",
    answer: `You keep full creative control and the client relationship; HomeLane handles execution, production, and supply chain after the design is signed off — backed by after-sales service and a 10-year warranty.\n\nAn independent designer builds brand trust, sources materials, manages carpenters, and chases work alone. With HomeLane, you retain full creative ownership — what gets designed, how it's presented to the client, and the client relationship all stay with you. HomeLane steps in only after the design is signed off, handling execution, production, and a strong supply chain, plus after-sales service and a 10-year warranty. SpaceCraft speeds up showing designs and converting clients, and as you scale, HomeLane shares SOPs across marketing, operations, and hiring and mentors you through the business learning curve. You get the backbone of a proven system while the craft and the customer stay yours.`,
    category: "General"
  },
  {
    id: "12",
    question: "What ongoing support does HomeLane provide after the studio launches?",
    answer: `Partners get continued central support, local awareness and launch marketing, SpaceCraft Pro access, and factory manufacturing with warranty fulfilment — as a lifetime partnership.\n\nBeyond the 90-day launch program, HomeLane provides six months of close central support and remains available afterwards. Ongoing, partners benefit from local awareness and launch marketing, SpaceCraft Pro, factory manufacturing and warranty fulfilment, and a toll-free number plus store microsite. The partnership is for the lifetime of the studio, with the 300% ROI achieved over the first three years.`,
    category: "Support"
  }
];

function FAQItem({ faq, isOpen, onToggle }: { faq: FAQ; isOpen: boolean; onToggle: () => void }) {
  return (
    <div
      className="border-b transition-colors"
      style={{ borderColor: '#DDDDDD' }}
    >
      <button
        onClick={onToggle}
        className="w-full text-left py-5 md:py-6 flex items-start justify-between gap-4 group transition-colors"
        style={{
          backgroundColor: 'transparent',
          border: 'none',
          cursor: 'pointer'
        }}
      >
        <span
          className="text-[16px] md:text-[18px] leading-[1.4] group-hover:text-[#E71C24] transition-colors"
          style={{
            fontFamily: "'Lato', sans-serif",
            fontWeight: 600,
            color: isOpen ? '#E71C24' : '#222222'
          }}
        >
          {faq.question}
        </span>
        <div
          className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all"
          style={{
            backgroundColor: isOpen ? '#E71C24' : '#F5F5F5',
            color: isOpen ? '#FFFFFF' : '#666666'
          }}
        >
          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pb-5 md:pb-6 pr-10 space-y-3">
              {faq.answer.split('\n\n').map((para, i) => (
                <p
                  key={i}
                  className="text-[14px] md:text-[16px] leading-[1.6]"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: i === 0 ? 600 : 400,
                    color: i === 0 ? '#333333' : '#555555'
                  }}
                >
                  {para}
                </p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [openId, setOpenId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section
      ref={ref}
      className="py-16 md:py-20 lg:py-[100px]"
      style={{ backgroundColor: "#FFFFFF" }}
    >
      <div className="max-w-[900px] mx-auto px-5 md:px-10">
        {/* Header */}
        <motion.div
          className="text-center mb-10 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2
            className="text-[28px] md:text-[36px] leading-[1.2] mb-4"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 600,
              color: "#222222",
            }}
          >
            The questions you're probably thinking right now.
          </h2>
          {/* <p
            className="text-[15px] md:text-[18px] leading-[24px] md:leading-[28px]"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 400,
              color: "#555555",
            }}
          >
            Everything you need to know about becoming a HomeLane franchise partner
          </p> */}
        </motion.div>

        {/* FAQ List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {faqs.map((faq) => (
            <FAQItem
              key={faq.id}
              faq={faq}
              isOpen={openId === faq.id}
              onToggle={() => handleToggle(faq.id)}
            />
          ))}
        </motion.div>

        {/* Still Have Questions CTA */}
        <motion.div
          className="mt-12 md:mt-16 text-center p-8 md:p-10 rounded-2xl"
          style={{
            backgroundColor: '#FAFAFA',
            border: '1px solid #DDDDDD'
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3
            className="text-[20px] md:text-[24px] leading-[1.3] mb-3"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 600,
              color: '#222222'
            }}
          >
            Still Have Questions?
          </h3>
          <p
            className="text-[15px] md:text-[16px] leading-[1.6] mb-5"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 400,
              color: '#555555'
            }}
          >
            Our franchise team is here to help. Schedule a call to discuss your specific situation.
          </p>
          <button
            onClick={() => window.dispatchEvent(new Event("open-floating-lead-form"))}
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-[5px] transition-all active:scale-[0.98]"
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
          </button>
        </motion.div>
      </div>
    </section>
  );
}
