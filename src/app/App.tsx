import { FranchiseProvider } from "./context/FranchiseContext";
import { Header } from "./components/header";
import { HeroCenteredGradient } from "./components/hero-centered-gradient";
import { InvestorMarquee } from "./components/investor-marquee";
import { MarketOpportunitySection } from "./components/market-opportunity-section";
import { FounderVideoInteractive } from "./components/founder-video-interactive";
import { FranchiseModelOption2 } from "./components/franchise-model-option-2";
import { SystemsPowerSection } from "./components/systems-power-section";
import { TimelineSection } from "./components/timeline-section";
import { SuccessStoriesSection } from "./components/success-stories-section";
import { MidPageTwoStepForm } from "./components/mid-page-two-step-form";
import { PartnerFitSection } from "./components/partner-fit-section";
import { GatedDownloadSection } from "./components/gated-download-section";
import { PressSection } from "./components/press-section";
import { PartnershipSplitSection } from "./components/partnership-split-section";
import { FAQSection } from "./components/faq-section";
import { Footer } from "./components/footer";
import { MobileStickyCtaBar } from "./components/mobile-sticky-cta-bar";
import { FloatingLeadForm } from "./components/floating-lead-form";
import { OfferBannerSection } from "./components/offer-banner-section";
import { SEO, franchiseSEO } from "./components/seo";

export default function App() {
  const handleApplyClick = () => {
    // Open floating lead form
    window.dispatchEvent(new Event("open-floating-lead-form"));
  };

  const handleTalkClick = () => {
    // Open contact modal or redirect
    console.log("Talk to partnership team clicked");
  };

  return (
    <FranchiseProvider>
      {/* SEO Component */}
      <SEO {...franchiseSEO} />

      <div
        className="min-h-screen"
        style={{
          fontFamily: "'Lato', sans-serif",
          backgroundColor: '#FFFFFF'
        }}
      >
        <Header />
        
        {/* Hero - Centered Gradient Design */}
        <HeroCenteredGradient onApplyClick={handleApplyClick} />

        {/* Market Opportunity */}
        <div id="opportunity">
          <MarketOpportunitySection />
        </div>

        {/* Founder Video - Interactive Chapters Design */}
        <FounderVideoInteractive />

        {/* What HomeLane Brings vs What You Bring */}
        <PartnershipSplitSection />

        {/* Mid-page Lead Form */}
        <MidPageTwoStepForm />

        {/* Offer Banner */}
        <OfferBannerSection />

        {/* Franchise Model Options - Hidden */}
        {/* <div id="model">
          <FranchiseModelOption2 />
        </div> */}

        {/* Systems Power */}
        <div id="how-it-works">
          <SystemsPowerSection />
        </div>
        
        {/* Timeline */}
        <TimelineSection />

        {/* Partner Fit Assessment */}
        <PartnerFitSection />

        {/* Success Stories */}
        <div id="stories">
          <SuccessStoriesSection />
        </div>

        {/* Investor Marquee */}
        <InvestorMarquee />

        {/* Press / Media Coverage */}
        <PressSection />

        {/* FAQ Section */}
        <FAQSection />

        {/* Gated Download */}
        <div id="gated-download">
          <GatedDownloadSection />
        </div>
        
        {/* Footer */}
        <Footer />
        
        {/* Mobile Sticky CTA Bar */}
        <MobileStickyCtaBar />
        
        {/* Floating Lead Form */}
        <FloatingLeadForm />
      </div>
    </FranchiseProvider>
  );
}