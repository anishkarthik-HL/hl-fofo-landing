import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function SystemsPowerSection() {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [currentIndex, setCurrentIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(true);

  const GAP = 16;

  const systems = [
    {
      heading: "The Studio",
      subtext: "500–2,000 sq ft. Branded fit-out, display kitchens and wardrobes. Customers walk in and see their future home in 3D.",
      image: "/images/storefront.jpg"
    },
    {
      heading: "SpaceCraft",
      subtext: "The design and pricing software every HomeLane designer uses. Customers can visualize their entire home in 3D, make changes in real time, and see pricing updates instantly. Most sign off before they leave.",
      image: "https://images.unsplash.com/photo-1653022860307-0ccb6379f78b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnRlcmlvciUyMGRlc2lnbiUyMHRlY2hub2xvZ3klMjAzRCUyMHNvZnR3YXJlfGVufDF8fHx8MTc3MzQ4OTI3NHww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      heading: "4 Manufacturing Factories",
      subtext: "Order goes to HomeLane's factories. Manufactured, quality-checked, delivered in 45 days, with a 10-year warranty. No carpenters to manage.",
      image: "/images/factory.jpg"
    }
  ];

  // Looped array: [last, ...originals, first]
  const loopedSystems = [
    systems[systems.length - 1],
    ...systems,
    systems[0]
  ];

  const getCardWidth = () => {
    if (containerRef.current) {
      return containerRef.current.offsetWidth;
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
    } else if (velocity > 300 || offset > (cardWidth * 0.3)) {
      newIndex = currentIndex - 1;
    }

    setIsTransitioning(true);
    setCurrentIndex(newIndex);
  };

  // Silent jump when hitting cloned cards
  useEffect(() => {
    if (currentIndex === 0) {
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(systems.length);
      }, 300);
    }
    if (currentIndex === loopedSystems.length - 1) {
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(1);
      }, 300);
    }
  }, [currentIndex]);

  // Re-enable transition after silent snap
  useEffect(() => {
    if (!isTransitioning) {
      const t = setTimeout(() => setIsTransitioning(true), 50);
      return () => clearTimeout(t);
    }
  }, [isTransitioning]);

  // Real index for dot indicators (0-based)
  const realIndex = currentIndex === 0
    ? systems.length - 1
    : currentIndex === loopedSystems.length - 1
    ? 0
    : currentIndex - 1;

  return (
    <section
      ref={ref}
      className="py-16 md:py-20 lg:py-[100px]"
      style={{ backgroundColor: "#FFFFFF" }}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 lg:px-[60px]">
        {/* Header */}
        <motion.div
          className="max-w-2xl mb-10 md:mb-16"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2
            className="text-[32px] md:text-[40px] leading-[1.2] mb-4"
            style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, color: "#222222" }}
          >
            The systems that power the{" "}
            <span style={{ color: "#E71C24" }}>HomeLane business model.</span>
          </h2>
          <p
            className="text-[16px] md:text-[18px]"
            style={{ fontFamily: "'Lato', sans-serif", fontWeight: 400, color: "#555555" }}
          >
            Every HomeLane studio runs on the same three things. This is the model you'd be plugging into.
          </p>
        </motion.div>

        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-5 md:gap-8">
          {systems.map((system, index) => (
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
                <ImageWithFallback src={system.image} alt={system.heading} className="w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)" }} />
              </div>
              <div className="p-5 md:p-6">
                <h3 className="text-[18px] md:text-[20px] leading-[28px] mb-3 md:mb-4" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 600, color: "#222222" }}>{system.heading}</h3>
                <p className="text-[14px] md:text-[16px] leading-[22px] md:leading-[24px]" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 400, color: "#212529" }}>{system.subtext}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden overflow-hidden" ref={containerRef}>
          <motion.div
            className="flex"
            style={{ gap: GAP }}
            drag="x"
            dragConstraints={{
              left: -((loopedSystems.length - 1) * (getCardWidth() + GAP)),
              right: 0
            }}
            dragElastic={0.1}
            dragMomentum={false}
            onDragEnd={handleDragEnd}
            animate={{
              x: -(currentIndex * (getCardWidth() + GAP))
            }}
            transition={
              isTransitioning
                ? { type: "spring", stiffness: 400, damping: 40 }
                : { duration: 0 }
            }
          >
            {loopedSystems.map((system, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-[16px] overflow-hidden shrink-0"
                style={{
                  width: '100%',
                  minWidth: '100%',
                  border: "1px solid #EEEEEE",
                  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)"
                }}
              >
                <div className="relative h-48">
                  <ImageWithFallback src={system.image} alt={system.heading} className="w-full h-full object-cover" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)" }} />
                </div>
                <div className="p-5">
                  <h3 className="text-[18px] leading-[28px] mb-3" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 600, color: "#222222" }}>{system.heading}</h3>
                  <p className="text-[14px] leading-[22px]" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 400, color: "#212529" }}>{system.subtext}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Dot Indicators */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {systems.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setIsTransitioning(true);
                  setCurrentIndex(index + 1);
                }}
                className="transition-all duration-300"
                style={{
                  width: realIndex === index ? '24px' : '8px',
                  height: '8px',
                  borderRadius: '4px',
                  backgroundColor: realIndex === index ? '#E71C24' : '#CCCCCC',
                  border: 'none',
                  cursor: 'pointer',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function OptionA() { return null; }
export function OptionB() { return null; }
export function OptionC() { return null; }
export function OptionD() { return null; }