import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { ExternalLink, Calendar } from "lucide-react";

interface Article {
  id: string;
  title: string;
  publication: string;
  date: string;
  excerpt: string;
  url: string;
  publicationColor: string;
  logo: string;
  logoType: "png" | "jpg" | "svg";
}

const articles: Article[] = [
  {
    id: "1",
    title: "HomeLane Plans Retail Footprint With 100 Franchise Stores",
    publication: "Retail4Growth",
    date: "2025",
    excerpt: "HomeLane is expanding its retail footprint with a target of 100 franchise stores, opening up partnership opportunities for entrepreneurs across India's growing home interiors market.",
    url: "https://www.retail4growth.com/news/homelane-plans-retail-footprint-with-100-franchise-stores-7682",
    publicationColor: "#1A1A2E",
    logo: "/images/press/retail4growth.png",
    logoType: "png"
  },
  {
    id: "2",
    title: "HomeLane Marks Profitability Inflection, Accelerates 100-Store Franchise Expansion",
    publication: "MTI News",
    date: "2025",
    excerpt: "Having reached a profitability inflection point, HomeLane is accelerating its 100-store franchise expansion plans as it scales its proven, asset-light business model nationwide.",
    url: "https://mtinews.in/homelane-marks-profitability-inflection-accelerates-100-store-franchise-expansion-plans-for-growth/",
    publicationColor: "#E74C3C",
    logo: "/images/press/mti-news.jpg",
    logoType: "jpg"
  },
  {
    id: "3",
    title: "HomeLane Targets 7–10 New Experience Centres in Metros",
    publication: "Indian Retailer",
    date: "2025",
    excerpt: "In an interview, HomeLane's leadership outlines plans to open 7 to 10 new experience centres across metro cities, driven by its franchise-led growth strategy.",
    url: "https://indianretailer.com/interview/retail-people/profiles/homelane-targets-7-10-new-experience-centres-metros",
    publicationColor: "#2C3E50",
    logo: "/images/press/indian-retailer.png",
    logoType: "png"
  },
  {
    id: "4",
    title: "Inside HomeLane's Mission to Redefine Home Design in India",
    publication: "Franchise India",
    date: "2025",
    excerpt: "A look inside HomeLane's mission to redefine home design in India through technology, manufacturing scale, and a franchise model built for committed local partners.",
    url: "https://www.franchiseindia.com/insights/en/interview/inside-homelanes-mission-to-redefine-home-design-in-india.57852",
    publicationColor: "#FF6B35",
    logo: "/images/press/franchise-india.svg",
    logoType: "svg"
  },
  {
    id: "5",
    title: "HomeLane Targets Full-Year Profitability in FY26 as Losses Narrow",
    publication: "The Hindu BusinessLine",
    date: "2025",
    excerpt: "With losses narrowing, HomeLane is targeting full-year profitability in FY26 — a milestone that underpins the strength of the model its franchise partners will run.",
    url: "https://www.thehindubusinessline.com/news/real-estate/homelane-targets-full-year-profitability-in-fy26-as-losses-narrow/article70440044.ece",
    publicationColor: "#2E86AB",
    logo: "/images/press/hindu-businessline.svg",
    logoType: "svg"
  }
];

function ArticleCard({ article, index, isInView }: { article: Article; index: number; isInView: boolean }) {
  return (
    <motion.a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block group"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div
        className="h-full p-6 rounded-xl transition-all duration-300"
        style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid #DDDDDD',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = '#E71C24';
          e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.08)';
          e.currentTarget.style.transform = 'translateY(-4px)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = '#DDDDDD';
          e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.04)';
          e.currentTarget.style.transform = 'translateY(0)';
        }}
      >
        {/* Date at top */}
        <div className="flex items-center gap-1.5 mb-3">
          <Calendar className="w-3.5 h-3.5" style={{ color: '#999999' }} />
          <span
            className="text-[13px]"
            style={{ fontFamily: "'Lato', sans-serif", fontWeight: 400, color: '#999999' }}
          >
            {article.date}
          </span>
        </div>

        {/* Title */}
        <h3
          className="text-[18px] md:text-[19px] leading-[1.4] mb-3 group-hover:text-[#E71C24] transition-colors"
          style={{ fontFamily: "'Lato', sans-serif", fontWeight: 600, color: '#222222' }}
        >
          {article.title}
        </h3>

        {/* Excerpt */}
        <p
          className="text-[14px] md:text-[15px] leading-[1.6] mb-4"
          style={{ fontFamily: "'Lato', sans-serif", fontWeight: 400, color: '#555555' }}
        >
          {article.excerpt}
        </p>

        {/* Bottom row: Read More + Logo */}
        <div className="flex items-center justify-between gap-3 mt-auto">
          <div className="flex items-center gap-2 group-hover:gap-3 transition-all">
            <span
              className="text-[14px]"
              style={{ fontFamily: "'Lato', sans-serif", fontWeight: 600, color: '#E71C24' }}
            >
              Read Full Article
            </span>
            <ExternalLink className="w-4 h-4" style={{ color: '#E71C24' }} />
          </div>

          {/* Publication Logo */}
          <img
            src={article.logo}
            alt={article.publication}
            className="h-7 w-auto object-contain opacity-70 group-hover:opacity-100 transition-opacity"
            style={{ maxWidth: '100px', filter: 'grayscale(100%)' }}
            onMouseEnter={(e) => (e.currentTarget.style.filter = 'none')}
            onMouseLeave={(e) => (e.currentTarget.style.filter = 'grayscale(100%)')}
          />
        </div>
      </div>
    </motion.a>
  );
}

export function PressSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-16 md:py-20 lg:py-[100px]"
      style={{ backgroundColor: "#FAFAFA" }}
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-[60px]">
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
            HomeLane in the News
          </h2>
          <p
            className="text-[15px] md:text-[18px] leading-[24px] md:leading-[28px] max-w-2xl mx-auto"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 400,
              color: "#555555",
            }}
          >
            Featured in India's leading business publications
          </p>
        </motion.div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {articles.map((article, index) => (
            <ArticleCard
              key={article.id}
              article={article}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
