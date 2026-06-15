import { useState } from "react";
import { motion } from "motion/react";
import { HeroCenteredGradient } from "./hero-centered-gradient";
import { HeroGlasmorphism } from "./hero-glassmorphism";
import { HeroBentoGrid } from "./hero-bento-grid";
import { FounderVideoInteractive } from "./founder-video-interactive";
import { FounderVideoImmersive } from "./founder-video-immersive";
import { FounderVideoSplit } from "./founder-video-split";

type SectionType = 'hero' | 'founder';
type HeroVariant = 'centered' | 'glass' | 'bento' | 'original';
type VideoVariant = 'interactive' | 'immersive' | 'split' | 'original';

export function DesignShowcase() {
  const [activeSection, setActiveSection] = useState<SectionType>('hero');
  const [heroVariant, setHeroVariant] = useState<HeroVariant>('centered');
  const [videoVariant, setVideoVariant] = useState<VideoVariant>('interactive');

  const handleApplyClick = () => {
    console.log('Apply clicked');
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FAFAFA' }}>
      {/* Control Panel */}
      <div 
        className="sticky top-0 z-50 py-6 border-b"
        style={{ 
          backgroundColor: '#FFFFFF',
          borderColor: '#DDDDDD'
        }}
      >
        <div className="max-w-[1400px] mx-auto px-[60px]">
          <div className="flex items-center justify-between gap-8">
            
            {/* Logo */}
            <div
              className="text-[24px] leading-[32px]"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontWeight: 700,
                color: '#E71C24'
              }}
            >
              HomeLane
            </div>

            {/* Section Toggle */}
            <div className="flex gap-2">
              <button
                onClick={() => setActiveSection('hero')}
                className="px-6 py-2 rounded-lg transition-all duration-300"
                style={{
                  backgroundColor: activeSection === 'hero' ? '#E71C24' : '#FFFFFF',
                  color: activeSection === 'hero' ? '#FFFFFF' : '#222222',
                  border: activeSection === 'hero' ? 'none' : '1px solid #DDDDDD',
                  fontFamily: "'Lato', sans-serif",
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Hero Section Designs
              </button>
              <button
                onClick={() => setActiveSection('founder')}
                className="px-6 py-2 rounded-lg transition-all duration-300"
                style={{
                  backgroundColor: activeSection === 'founder' ? '#E71C24' : '#FFFFFF',
                  color: activeSection === 'founder' ? '#FFFFFF' : '#222222',
                  border: activeSection === 'founder' ? 'none' : '1px solid #DDDDDD',
                  fontFamily: "'Lato', sans-serif",
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Founder Video Designs
              </button>
            </div>

            {/* Variant Selector */}
            <div className="flex gap-2">
              {activeSection === 'hero' ? (
                <>
                  <VariantButton 
                    label="Centered Gradient" 
                    active={heroVariant === 'centered'}
                    onClick={() => setHeroVariant('centered')}
                  />
                  <VariantButton 
                    label="Glassmorphism" 
                    active={heroVariant === 'glass'}
                    onClick={() => setHeroVariant('glass')}
                  />
                  <VariantButton 
                    label="Bento Grid" 
                    active={heroVariant === 'bento'}
                    onClick={() => setHeroVariant('bento')}
                  />
                </>
              ) : (
                <>
                  <VariantButton 
                    label="Interactive Chapters" 
                    active={videoVariant === 'interactive'}
                    onClick={() => setVideoVariant('interactive')}
                  />
                  <VariantButton 
                    label="Immersive" 
                    active={videoVariant === 'immersive'}
                    onClick={() => setVideoVariant('immersive')}
                  />
                  <VariantButton 
                    label="Split Layout" 
                    active={videoVariant === 'split'}
                    onClick={() => setVideoVariant('split')}
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div>
        {activeSection === 'hero' ? (
          <>
            {heroVariant === 'centered' && <HeroCenteredGradient onApplyClick={handleApplyClick} />}
            {heroVariant === 'glass' && <HeroGlasmorphism onApplyClick={handleApplyClick} />}
            {heroVariant === 'bento' && <HeroBentoGrid onApplyClick={handleApplyClick} />}
          </>
        ) : (
          <>
            {videoVariant === 'interactive' && <FounderVideoInteractive />}
            {videoVariant === 'immersive' && <FounderVideoImmersive />}
            {videoVariant === 'split' && <FounderVideoSplit />}
          </>
        )}
      </div>

      {/* Design Notes */}
      <div className="py-16" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="max-w-[1200px] mx-auto px-[60px]">
          <h3
            className="text-[28px] leading-[36px] mb-6"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 600,
              color: '#222222'
            }}
          >
            Design Notes
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            {activeSection === 'hero' ? (
              <>
                <DesignNote
                  title="Centered Gradient"
                  description="Modern, Stripe-inspired design with animated gradient background, floating orbs, and glassmorphic stat cards. Perfect for premium feel."
                  features={['Mouse-tracking gradient', 'Floating animations', 'Glassmorphic cards', 'Premium shadows']}
                />
                <DesignNote
                  title="Glassmorphism"
                  description="Apple-style full-bleed hero with blur effects, floating glass cards, and parallax scrolling. Immersive and elegant."
                  features={['Full-bleed background', 'Blur overlays', 'Floating cards', 'Scroll parallax']}
                />
                <DesignNote
                  title="Bento Grid"
                  description="Modern card-based layout inspired by Apple and Linear. Interactive tiles with hover effects and visual hierarchy."
                  features={['Card-based layout', 'Mixed content types', 'Hover interactions', 'Modern spacing']}
                />
              </>
            ) : (
              <>
                <DesignNote
                  title="Interactive Chapters"
                  description="Notion-inspired design with video chapters sidebar. Users can jump to sections and see progress tracking."
                  features={['Chapter navigation', 'Progress tracking', 'Interactive timeline', 'Side panel UI']}
                />
                <DesignNote
                  title="Immersive"
                  description="Full-width cinematic experience with scroll-triggered animations, modern video controls, and key takeaways."
                  features={['Scroll animations', 'Scale transforms', 'Modern controls', 'Quote sections']}
                />
                <DesignNote
                  title="Split Layout"
                  description="Clean two-column design with connected timeline points. Interactive key points that sync with video content."
                  features={['Split layout', 'Connected timeline', 'Interactive points', 'Visual connections']}
                />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper Components
function VariantButton({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 rounded-lg transition-all duration-300 whitespace-nowrap"
      style={{
        backgroundColor: active ? '#FEF7F7' : 'transparent',
        color: active ? '#E71C24' : '#555555',
        border: active ? '1px solid #E71C24' : '1px solid transparent',
        fontFamily: "'Lato', sans-serif",
        fontSize: '13px',
        fontWeight: active ? 600 : 500,
        cursor: 'pointer'
      }}
    >
      {label}
    </button>
  );
}

function DesignNote({ title, description, features }: { title: string; description: string; features: string[] }) {
  return (
    <div
      className="p-6 rounded-xl"
      style={{
        backgroundColor: '#FAFAFA',
        border: '1px solid #DDDDDD'
      }}
    >
      <h4
        className="text-[20px] leading-[28px] mb-3"
        style={{
          fontFamily: "'Lato', sans-serif",
          fontWeight: 600,
          color: '#222222'
        }}
      >
        {title}
      </h4>
      <p
        className="text-[15px] leading-[24px] mb-4"
        style={{
          fontFamily: "'Lato', sans-serif",
          fontWeight: 400,
          color: '#555555'
        }}
      >
        {description}
      </p>
      <ul className="space-y-2">
        {features.map((feature, index) => (
          <li
            key={index}
            className="text-[14px] leading-[20px] flex items-center gap-2"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 500,
              color: '#555555'
            }}
          >
            <span style={{ color: '#E71C24' }}>•</span>
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
}
