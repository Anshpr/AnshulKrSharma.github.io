import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, ChevronLeft, ChevronRight, Calendar } from "lucide-react";

export default function CertificatesSection() {
  const [currentCertIndex, setCurrentCertIndex] = useState(0);

  const certificates = [
    {
      id: 1,
      title: "SEBI Investor Awareness Test",
      issuer: "Securities and Exchange Board of India",
      date: "2025",
      category: "Finance & Trading",
      description:
        "Comprehensive understanding of capital markets, investor rights, and regulatory framework",
      color: "#6C5CE7",
      bgGradient: "from-[#6C5CE7]/20 to-[#8B7ED8]/20",
      iconBg: "bg-[#6C5CE7]/20",
      verify: "#",
    },
    {
      id: 2,
      title: "NISM Financial Literacy Course for Bharat",
      issuer: "National Institute of Securities Markets",
      date: "2025",
      category: "Financial Education",
      description:
        "Advanced financial literacy covering investment products, risk management, and market operations",
      color: "#00E5FF",
      bgGradient: "from-[#00E5FF]/20 to-[#33F0FF]/20",
      iconBg: "bg-[#00E5FF]/20",
      verify: "#",
    },
    {
      id: 3,
      title: "IBM Agile Explorer",
      issuer: "IBM",
      date: "August 2025",
      category: "Project Management",
      description:
        "Agile methodologies, Scrum framework, and iterative development practices for modern software teams",
      color: "#FF0080",
      bgGradient: "from-[#FF0080]/20 to-[#FF3399]/20",
      iconBg: "bg-[#FF0080]/20",
      verify: "#",
    },
    {
      id: 4,
      title: "Siemens Project Manager Simulation",
      issuer: "Siemens",
      date: "May 2025",
      category: "Leadership",
      description:
        "Real-world project management simulation covering resource allocation, timeline management, and stakeholder communication",
      color: "#6C5CE7",
      bgGradient: "from-[#6C5CE7]/20 to-[#8B7ED8]/20",
      iconBg: "bg-[#6C5CE7]/20",
      verify: "#",
    },
    {
      id: 5,
      title: "LinkedIn Marketing Fundamentals",
      issuer: "LinkedIn Learning",
      date: "2025 - 2027",
      category: "Digital Marketing",
      description:
        "Comprehensive digital marketing strategies, content creation, and audience engagement techniques",
      color: "#00E5FF",
      bgGradient: "from-[#00E5FF]/20 to-[#33F0FF]/20",
      iconBg: "bg-[#00E5FF]/20",
      verify: "#",
    },
    {
      id: 6,
      title: "Accenture Developer & Technology Job Simulation",
      issuer: "Accenture",
      date: "December 2024",
      category: "Software Development",
      description:
        "Hands-on experience in enterprise software development, technology consulting, and client solutions",
      color: "#FF0080",
      bgGradient: "from-[#FF0080]/20 to-[#FF3399]/20",
      iconBg: "bg-[#FF0080]/20",
      verify: "#",
    },
  ];

  const nextCert = () => {
    setCurrentCertIndex((prev) => (prev + 1) % certificates.length);
  };

  const prevCert = () => {
    setCurrentCertIndex(
      (prev) => (prev - 1 + certificates.length) % certificates.length,
    );
  };

  const getCertificatesByIndex = (centerIndex) => {
    const items = [];
    for (let i = -2; i <= 2; i++) {
      const index =
        (centerIndex + i + certificates.length) % certificates.length;
      items.push({
        ...certificates[index],
        position: i,
        isCenter: i === 0,
      });
    }
    return items;
  };

  const displayCerts = getCertificatesByIndex(currentCertIndex);

  return (
    <section
      id="certificates"
      className="relative py-32 px-6 overflow-hidden"
      style={{
        fontFamily:
          'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Certifications
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#6C5CE7] to-[#00E5FF] rounded-full mx-auto mb-8"></div>
          <p className="text-xl text-[#9CA3AF] max-w-3xl mx-auto leading-relaxed">
            Professional certifications spanning finance, technology, and
            project management domains
          </p>
        </motion.div>

        {/* 3D Carousel */}
        <div className="relative h-[500px] flex items-center justify-center mb-16">
          <AnimatePresence mode="sync">
            {displayCerts.map((cert) => (
              <motion.div
                key={cert.id}
                initial={{
                  x: cert.position * 300,
                  scale: cert.isCenter ? 1 : 0.8,
                  rotateY: cert.position * 25,
                  z: cert.isCenter ? 0 : -100,
                }}
                animate={{
                  x: cert.position * 280,
                  scale: cert.isCenter ? 1 : 0.75,
                  rotateY: cert.position * 20,
                  z: cert.isCenter ? 0 : -150,
                  opacity: Math.abs(cert.position) <= 2 ? 1 : 0,
                }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{
                  duration: 0.5,
                  ease: "easeInOut",
                  type: "spring",
                  stiffness: 100,
                }}
                className={`absolute w-80 h-96 ${cert.isCenter ? "z-10" : "z-0"}`}
                style={{
                  transformStyle: "preserve-3d",
                  perspective: 1000,
                }}
              >
                <div
                  className={`relative w-full h-full rounded-2xl backdrop-blur-md border border-[rgba(255,255,255,0.12)] p-6 cursor-pointer transition-all duration-300 ${
                    cert.isCenter
                      ? "hover:scale-105 shadow-2xl shadow-black/30"
                      : "hover:scale-110 opacity-70 hover:opacity-90"
                  }`}
                  style={{
                    background: `linear-gradient(135deg, ${cert.bgGradient.replace("from-", "").replace("to-", ", ")}, rgba(0,0,0,0.3))`,
                    boxShadow: cert.isCenter
                      ? `0 25px 50px ${cert.color}30`
                      : "0 10px 30px rgba(0,0,0,0.5)",
                  }}
                  onClick={() =>
                    setCurrentCertIndex(
                      certificates.findIndex((c) => c.id === cert.id),
                    )
                  }
                >
                  {/* Glow effect for center card */}
                  {cert.isCenter && (
                    <div
                      className="absolute inset-0 rounded-2xl opacity-50 blur-2xl -z-10"
                      style={{ backgroundColor: cert.color + "40" }}
                    />
                  )}

                  {/* Certificate Icon */}
                  <div
                    className={`w-16 h-16 rounded-2xl ${cert.iconBg} flex items-center justify-center mb-6`}
                  >
                    <Award size={32} style={{ color: cert.color }} />
                  </div>

                  {/* Category Badge */}
                  <div
                    className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4 border"
                    style={{
                      backgroundColor: cert.color + "20",
                      borderColor: cert.color + "40",
                      color: cert.color,
                    }}
                  >
                    {cert.category}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-3 leading-tight">
                    {cert.title}
                  </h3>

                  {/* Issuer */}
                  <p className="text-[#9CA3AF] font-semibold mb-2">
                    {cert.issuer}
                  </p>

                  {/* Date */}
                  <div className="flex items-center gap-2 text-[#9CA3AF] text-sm mb-4">
                    <Calendar size={14} />
                    <span>{cert.date}</span>
                  </div>

                  {/* Description */}
                  <p className="text-[#9CA3AF] text-sm leading-relaxed mb-6 line-clamp-3">
                    {cert.description}
                  </p>

                  {/* Corner decoration */}
                  <div
                    className="absolute top-0 right-0 w-20 h-20 rounded-2xl opacity-20"
                    style={{
                      background: `linear-gradient(135deg, ${cert.color} 0%, transparent 100%)`,
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div className="absolute left-4 top-1/2 -translate-y-1/2 z-20">
            <motion.button
              onClick={prevCert}
              whileHover={{ scale: 1.1, x: -5 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-full bg-[rgba(255,255,255,0.1)] backdrop-blur-md border border-[rgba(255,255,255,0.2)] text-white hover:bg-[rgba(255,255,255,0.2)] transition-all duration-300"
            >
              <ChevronLeft size={24} />
            </motion.button>
          </div>

          <div className="absolute right-4 top-1/2 -translate-y-1/2 z-20">
            <motion.button
              onClick={nextCert}
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-full bg-[rgba(255,255,255,0.1)] backdrop-blur-md border border-[rgba(255,255,255,0.2)] text-white hover:bg-[rgba(255,255,255,0.2)] transition-all duration-300"
            >
              <ChevronRight size={24} />
            </motion.button>
          </div>
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center gap-3 mb-12">
          {certificates.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentCertIndex(index)}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentCertIndex
                  ? "bg-[#00E5FF] shadow-lg shadow-[#00E5FF]/50"
                  : "bg-[rgba(255,255,255,0.3)] hover:bg-[rgba(255,255,255,0.5)]"
              }`}
            />
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div className="text-center p-6 rounded-2xl bg-[rgba(255,255,255,0.05)] backdrop-blur-md border border-[rgba(255,255,255,0.12)]">
            <div className="text-4xl font-bold text-[#6C5CE7] mb-2">6+</div>
            <div className="text-[#9CA3AF] font-semibold">
              Professional Certifications
            </div>
          </div>

          <div className="text-center p-6 rounded-2xl bg-[rgba(255,255,255,0.05)] backdrop-blur-md border border-[rgba(255,255,255,0.12)]">
            <div className="text-4xl font-bold text-[#00E5FF] mb-2">4</div>
            <div className="text-[#9CA3AF] font-semibold">Domains Covered</div>
          </div>

          <div className="text-center p-6 rounded-2xl bg-[rgba(255,255,255,0.05)] backdrop-blur-md border border-[rgba(255,255,255,0.12)]">
            <div className="text-4xl font-bold text-[#FF0080] mb-2">2025</div>
            <div className="text-[#9CA3AF] font-semibold">
              Latest Certifications
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
