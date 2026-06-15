import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "motion/react";

export function SuccessStoriesSection() {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [currentIndex, setCurrentIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(true);

  const GAP = 16;

  const partners = [
    {
      name: "Deeksha L & Sai Kiran",
      designation: "Franchise Partners",
      city: "HomeLane Nallagandla, Hyderabad",
      image: "/images/nallagandla.jpg",
      story: "We got our own home interiors done with HomeLane. Loved the experience so much, we became franchise partners.",
      metric1: "₹5 Cr annual revenue",
      metric2: "120+ projects delivered",
    },
    {
      name: "DVV Satyanarayana",
      designation: "Franchise Partner",
      city: "HomeLane Madhurwada, Visakhapatnam",
      image: "/images/madhurwada.jpg",
      story: "We got our own home interiors done with HomeLane. Loved the experience so much, we became franchise partners.",
      metric1: "₹3.5 Cr annual revenue",
      metric2: "85+ projects delivered",
    },
    {
      name: "Sneha Vutukuri & Venkata Nerella",
      designation: "Franchise Partners",
      city: "HomeLane Benz Circle, Vijayawada",
      image: "/images/benz-circle.jpg",
      story: "We got our own home interiors done with HomeLane. Loved the experience so much, we became franchise partners.",
      metric1: "₹4 Cr annual revenue",
      metric2: "100+ projects delivered",
    },
  ];

  const loopedPartners = [
    partners[partners.length - 1],
    ...partners,
    partners[0],
  ];

  const getCardWidth = () => {
    if (containerRef.current) {
      return containerRef.current.offsetWidth - GAP;
    }
    return 300;
  };

  const handleDragEnd = (_, info) => {
    const cardWidth = getCardWidth() + GAP;
    const offset = info.offset.x;
    const velocity = info.velocity.x;

    let newIndex = currentIndex;

    if (velocity < -300 || offset < -(cardWidth * 0.3)) {
      newIndex = currentIndex + 1;
    } else if (velocity > 300 || offset > cardWidth * 0.3) {
      newIndex = currentIndex - 1;
    }

    setIsTransitioning(true);
    setCurrentIndex(newIndex);
  };

  useEffect(() => {
    if (currentIndex === 0) {
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(partners.length);
      }, 300);
    }
    if (currentIndex === loopedPartners.length - 1) {
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(1);
      }, 300);
    }
  }, [currentIndex]);

  useEffect(() => {
    if (!isTransitioning) {
      const t = setTimeout(() => setIsTransitioning(true), 50);
      return () => clearTimeout(t);
    }
  }, [isTransitioning]);

  const realIndex =
    currentIndex === 0
      ? partners.length - 1
      : currentIndex === loopedPartners.length - 1
        ? 0
        : currentIndex - 1;

  return (
    <section
      ref={ref}
      className="py-16 md:py-20 lg:py-[100px]"
      style={{ backgroundColor: "#FAFAFA" }}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 lg:px-[60px]">
        <div className="text-center mb-10 md:mb-16">
        <motion.h2
          className="text-[28px] md:text-[36px] leading-[1.2] text-center mb-10 md:mb-16"
          style={{ fontFamily: "'Lato', sans-serif", fontWeight: 600, color: "#222222" }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Testimonials from Existing Franchisee Partners
        </motion.h2>
         <motion.p
            className="text-[15px] md:text-[18px] leading-[24px] md:leading-[28px] max-w-2xl mx-auto"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 400,
              color: '#555555'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Three partners. Three different cities. Three different reasons they took the leap.
          </motion.p>
        </div>
        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-5 md:gap-8">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-[16px] overflow-hidden"
              style={{ border: "1px solid #EEEEEE", boxShadow: "0 2px 12px rgba(0, 0, 0, 0.04)" }}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
              whileHover={{ y: -6, boxShadow: "0 12px 32px rgba(0, 0, 0, 0.1)", transition: { duration: 0.3 } }}
              whileTap={{ y: -3, scale: 0.98, transition: { duration: 0.15 } }}
            >
              <div className="relative h-48 md:h-64">
                <img src={partner.image} alt={partner.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)" }} />
              </div>
              <div className="p-5 md:p-6">
                <h3 className="text-[18px] md:text-[20px] leading-[28px] mb-1" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 600, color: "#222222" }}>{partner.name}</h3>
                <p className="text-[12px] md:text-[13px] leading-[18px] mb-0.5" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 600, color: "#E71C24" }}>{partner.designation}</p>
                <p className="text-[13px] md:text-[14px] leading-[20px] mb-3 md:mb-4" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 400, color: "#555555" }}>{partner.city}</p>
                <p className="text-[14px] md:text-[16px] leading-[22px] md:leading-[24px]" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 400, color: "#212529" }}>{partner.story}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden overflow-hidden" ref={containerRef}>
          <motion.div
            className="flex"
            style={{ gap: GAP, cursor: "grab" }}
            drag="x"
            dragConstraints={{
              left: -((loopedPartners.length - 1) * (getCardWidth() + GAP)),
              right: 0,
            }}
            dragElastic={0.1}
            dragMomentum={false}
            onDragEnd={handleDragEnd}
            animate={{
              x: -(currentIndex * (getCardWidth() + GAP)),
            }}
            transition={
              isTransitioning
                ? { type: "spring", stiffness: 400, damping: 40 }
                : { duration: 0 }
            }
            whileTap={{ cursor: "grabbing" }}
          >
            {loopedPartners.map((partner, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-[16px] overflow-hidden shrink-0"
                style={{
                  width: `calc(100% - ${GAP}px)`,
                  minWidth: `calc(100% - ${GAP}px)`,
                  border: "1px solid #EEEEEE",
                  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.12)",
                }}
              >
                <div className="relative h-48">
                  <img src={partner.image} alt={partner.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)" }} />
                </div>
                <div className="p-5">
                  <h3 className="text-[18px] leading-[28px] mb-1" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 600, color: "#222222" }}>{partner.name}</h3>
                  <p className="text-[12px] leading-[18px] mb-0.5" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 600, color: "#E71C24" }}>{partner.designation}</p>
                  <p className="text-[13px] leading-[20px] mb-3" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 400, color: "#555555" }}>{partner.city}</p>
                  <p className="text-[14px] leading-[22px]" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 400, color: "#212529" }}>{partner.story}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Dot Indicators */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {partners.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setIsTransitioning(true);
                  setCurrentIndex(index + 1);
                }}
                className="transition-all duration-300"
                style={{
                  width: realIndex === index ? "24px" : "8px",
                  height: "8px",
                  borderRadius: "4px",
                  backgroundColor: realIndex === index ? "#E71C24" : "#CCCCCC",
                  border: "none",
                  cursor: "pointer",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}