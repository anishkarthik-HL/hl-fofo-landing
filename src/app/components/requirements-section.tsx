import { useRef } from "react";
import { IndianRupee, MapPin, Users, Clock, Briefcase, DraftingCompass, HardHat, Building2 } from "lucide-react";
import { motion, useInView } from "motion/react";

const requirements = [
  {
    icon: IndianRupee,
    label: "Investment",
    detail: "Typically between ₹25L – ₹40L, depending on the studio format and location.",
    color: "#E71C24",
  },
  {
    icon: MapPin,
    label: "Studio Space",
    detail: "A 500–1000 sq. ft. experience centre to showcase designs, materials, and meet customers.",
    color: "#4A90E2",
  },
  {
    icon: Users,
    label: "Core Team",
    detail: "A small team of designers and sales associates to handle consultations and project coordination.",
    color: "#7C3AED",
  },
  {
    icon: Clock,
    label: "Active Involvement",
    detail: "Partners are expected to be actively involved in running and growing the studio.",
    color: "#059669",
  },
];

const profiles = [
  {
    icon: Briefcase,
    title: "Interior Designers",
    desc: "Designers looking to expand their practice into a full-scale interiors business.",
  },
  {
    icon: DraftingCompass,
    title: "Architects",
    desc: "Architects interested in offering complete interior solutions to their clients.",
  },
  {
    icon: HardHat,
    title: "Contractors & Consultants",
    desc: "Professionals with project experience and strong local market networks.",
  },
  {
    icon: Building2,
    title: "Business Owners",
    desc: "Entrepreneurs exploring a new opportunity in the growing interiors market.",
  },
];

export function RequirementsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-16 md:py-24 lg:py-[30px] relative"
      style={{ backgroundColor: "#FFFFFF" }}
    >
      <div className="max-w-[1320px] mx-auto px-5 md:px-10 lg:px-[30px]">
        {/* Top Split Section: 40/60 Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* Left Column: Intro */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            {/* <motion.div
              className="inline-block px-3 py-1.5 rounded-full mb-6"
              style={{ backgroundColor: "#FCE8E9" }}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              <span
                className="text-[13px] leading-[16px]"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 700,
                  color: "#E71C24",
                  letterSpacing: "0.5px",
                  textTransform: "uppercase",
                }}
              >
                Basic Requirements
              </span>
            </motion.div> */}
            
            <motion.h2
              className="text-[32px] md:text-[40px] lg:text-[46px] leading-[1.15] mb-6"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontWeight: 700,
                color: "#222222",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              What It Takes to Start a HomeLane Partnership
            </motion.h2>
            
            <motion.p
              className="text-[16px] md:text-[18px] leading-[28px] max-w-lg"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontWeight: 400,
                color: "#555555",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Starting a HomeLane studio is designed to be straightforward for the right partners. HomeLane provides the systems, brand, and ecosystem — while partners focus on building and growing the local business.
            </motion.p>
          </div>

          {/* Right Column: 2x2 Requirements Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              {requirements.map((req, index) => (
                <motion.div
                  key={index}
                  className="p-6 md:p-8 rounded-[20px] transition-all duration-300"
                  style={{
                    backgroundColor: "#FAFAFA",
                    border: "1px solid #EEEEEE",
                  }}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  whileHover={{
                    y: -4,
                    backgroundColor: "#FFFFFF",
                    boxShadow: "0 12px 32px rgba(0,0,0,0.06)",
                    borderColor: `${req.color}30`,
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6"
                    style={{ backgroundColor: `${req.color}15` }}
                  >
                    <req.icon className="w-6 h-6" style={{ color: req.color }} />
                  </div>
                  <h3
                    className="text-[20px] leading-[28px] mb-3"
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontWeight: 700,
                      color: "#222222",
                    }}
                  >
                    {req.label}
                  </h3>
                  <p
                    className="text-[15px] leading-[24px]"
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontWeight: 400,
                      color: "#666666",
                    }}
                  >
                    {req.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section: Ideal Partner Profiles */}
        <div className="mt-20 md:mt-16 pt-16 md:pt-20 border-t" style={{ borderColor: "#EEEEEE" }}>
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start mb-10">
            <div className="lg:w-1/3">
              <motion.h3
                className="text-[28px] md:text-[34px] leading-[1.2] mb-4"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 700,
                  color: "#222222",
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                Ideal Partner Profiles
              </motion.h3>
            </div>
            <div className="lg:w-2/3">
              <motion.p
                className="text-[16px] md:text-[18px] leading-[28px] max-w-2xl"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 400,
                  color: "#555555",
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                This opportunity works best for professionals who understand the home interiors market and want to scale their business using structured systems.
              </motion.p>
            </div>
          </div>

          {/* Profile Cards - Horizontal wrap */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {profiles.map((profile, index) => (
              <motion.div
                key={index}
                className="p-6 rounded-[16px] group"
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #E5E5E5",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.02)",
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                whileHover={{
                  y: -2,
                  boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
                  borderColor: "#E71C24",
                }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-300"
                    style={{ backgroundColor: "#F5F5F5" }}
                  >
                    <profile.icon className="w-4 h-4 text-gray-500 group-hover:text-[#E71C24]" />
                  </div>
                  <h4
                    className="text-[16px] leading-[22px]"
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontWeight: 700,
                      color: "#222222",
                    }}
                  >
                    {profile.title}
                  </h4>
                </div>
                <p
                  className="text-[14px] leading-[22px] ml-11"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 400,
                    color: "#666666",
                  }}
                >
                  {profile.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
