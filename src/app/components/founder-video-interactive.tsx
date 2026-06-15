import { useState, useRef } from "react";
import { Play } from "lucide-react";
import { motion, useInView } from "motion/react";

interface FounderVideo {
  id: string;
  founderName: string;
  founderTitle: string;
  // topic: string;
  description: string;
  thumbnailUrl: string;
}

export function FounderVideoInteractive() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [playingVideo, setPlayingVideo] = useState<
    string | null
  >(null);

  const founderVideos: FounderVideo[] = [
    {
      id: "vision",
      founderName: "Srikanth Iyer",
      founderTitle: "Co-Founder & CEO, HomeLane",
      // topic: "The Vision & Market Opportunity",
      description:
        "Four-time entrepreneur. Built India's most trusted home interiors brand. Now he's handing you the playbook to run one yourself.",
      thumbnailUrl:
        "/images/srikanth.jpg",
    },
    {
      id: "support",
      founderName: "Tanuj Choudhry",
      founderTitle: "Co-Founder & COO, HomeLane",
      // topic: "Technology & Partner Support",
      description:
        "Ex-McKinsey, ex-Amazon. Joined to build the factories, technology, and operations that run HomeLane at scale. Now the same machine runs your studio.",
      thumbnailUrl:
        "/images/tanuj.jpg",
    },
  ];

  return (
    <section
      ref={ref}
      className="py-16 md:py-20 lg:py-[100px] relative overflow-hidden"
      style={{ backgroundColor: "#FFFFFF" }}
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-[60px]">
        {/* Header */}
        <div className="text-center mb-10 md:mb-16">
          <motion.h2
            className="text-[28px] md:text-[36px] leading-[1.2] mb-4 md:mb-6"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 600,
              color: "#222222",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Hear It From the People Who Built It.
          </motion.h2>

          <motion.p
            className="text-[15px] md:text-[18px] leading-[24px] md:leading-[28px] max-w-2xl mx-auto"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 400,
              color: "#555555",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            They built India's leading home interiors brand. Now
            they want to grow it with you.
          </motion.p>
        </div>

        {/* Two Founder Videos - Side by Side on Desktop, Stacked on Mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {founderVideos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.3 + index * 0.15,
              }}
            >
              {/* Video Player */}
              <div className="relative rounded-2xl overflow-hidden h-[240px] md:h-[320px] lg:h-[360px] mb-5">
                <img
                  src={video.thumbnailUrl}
                  alt={`${video.founderName} - ${video.topic}`}
                  className="w-full h-full object-cover"
                />

                {/* Overlay */}
                <div
                  className="absolute inset-0 flex items-center justify-center transition-all duration-300"
                  style={{
                    backgroundColor:
                      playingVideo === video.id
                        ? "rgba(0, 0, 0, 0.3)"
                        : "rgba(0, 0, 0, 0.5)",
                  }}
                >
                  {playingVideo !== video.id && (
                    <motion.button
                      onClick={() => setPlayingVideo(video.id)}
                      className="group relative w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center"
                      style={{
                        backgroundColor: "#E71C24",
                        border: "none",
                        cursor: "pointer",
                      }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Play
                        className="w-8 h-8 md:w-10 md:h-10 text-white ml-1"
                        fill="white"
                      />

                      {/* Pulse Ring */}
                      <span
                        className="absolute inset-0 rounded-full animate-ping"
                        style={{
                          backgroundColor:
                            "rgba(231, 28, 36, 0.6)",
                        }}
                      />
                    </motion.button>
                  )}
                </div>
              </div>

              {/* Video Info */}
              <div>
                <h3
                  className="text-[20px] md:text-[22px] leading-[1.3] mb-2"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 600,
                    color: "#222222",
                  }}
                >
                  {video.founderName}
                </h3>

                <div className="flex items-center gap-2 mb-3">
                  <span
                    className="text-[15px] md:text-[16px] leading-[1.4]"
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontWeight: 600,
                      color: "#E71C24",
                    }}
                  >
                    {video.founderTitle}
                  </span>
                  {/* <span
                    className="text-[14px] md:text-[15px] leading-[1.4]"
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontWeight: 400,
                      color: '#666666'
                    }}
                  >
                    • {video.founderTitle}
                  </span> */}
                </div>

                <p
                  className="text-[14px] md:text-[15px] leading-[1.6]"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 400,
                    color: "#555555",
                  }}
                >
                  {video.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}