import { useEffect } from "react";

interface SEOProps {
  title: string;
  description: string;
  keywords: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  canonicalUrl?: string;
}

export function SEO({
  title,
  description,
  keywords,
  ogTitle,
  ogDescription,
  ogImage,
  canonicalUrl
}: SEOProps) {
  useEffect(() => {
    // Set document title
    document.title = title;

    // Set or update meta tags
    const setMetaTag = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attribute}="${name}"]`);

      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }

      element.setAttribute('content', content);
    };

    // Basic meta tags
    setMetaTag('description', description);
    setMetaTag('keywords', keywords);

    // Open Graph tags
    setMetaTag('og:title', ogTitle || title, true);
    setMetaTag('og:description', ogDescription || description, true);
    setMetaTag('og:type', 'website', true);

    if (ogImage) {
      setMetaTag('og:image', ogImage, true);
    }

    // Twitter Card tags
    setMetaTag('twitter:card', 'summary_large_image');
    setMetaTag('twitter:title', ogTitle || title);
    setMetaTag('twitter:description', ogDescription || description);

    if (ogImage) {
      setMetaTag('twitter:image', ogImage);
    }

    // Canonical URL
    if (canonicalUrl) {
      let linkElement = document.querySelector('link[rel="canonical"]');

      if (!linkElement) {
        linkElement = document.createElement('link');
        linkElement.setAttribute('rel', 'canonical');
        document.head.appendChild(linkElement);
      }

      linkElement.setAttribute('href', canonicalUrl);
    }

    // Structured data for Organization
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "HomeLane",
      "url": canonicalUrl || window.location.href,
      "logo": ogImage || "",
      "description": description,
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91-1800-102-4663",
        "contactType": "Customer Service",
        "email": "hello@homelane.com",
        "areaServed": "IN",
        "availableLanguage": ["English", "Hindi"]
      },
      "sameAs": [
        "https://www.facebook.com/homelaneindia",
        "https://www.instagram.com/homelane_official",
        "https://twitter.com/homelane",
        "https://www.linkedin.com/company/homelane"
      ]
    };

    // Add or update structured data script
    let scriptElement = document.querySelector('script[type="application/ld+json"]');

    if (!scriptElement) {
      scriptElement = document.createElement('script');
      scriptElement.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptElement);
    }

    scriptElement.textContent = JSON.stringify(structuredData);

  }, [title, description, keywords, ogTitle, ogDescription, ogImage, canonicalUrl]);

  return null; // This component doesn't render anything
}

// Default SEO configuration for the franchise page
export const franchiseSEO = {
  title: "HomeLane Franchise Opportunity | Partner with India's Leading Home Interiors Brand",
  description: "Join HomeLane's franchise network and build a profitable interior design business. Get access to proven systems, technology platform, and comprehensive support. Investment from ₹20L. Apply now.",
  keywords: "HomeLane franchise, interior design franchise India, home interiors franchise, modular kitchen franchise, franchise opportunity India, interior design business, HomeLane partner, home decor franchise",
  ogTitle: "Build Your Interior Design Business with HomeLane Franchise",
  ogDescription: "Partner with HomeLane and tap into India's ₹1.5L Cr home interiors market. Proven business model, technology platform, and end-to-end support.",
  ogImage: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
};
