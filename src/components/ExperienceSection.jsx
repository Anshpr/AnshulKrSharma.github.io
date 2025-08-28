import { motion } from "motion/react";
import {
  Briefcase,
  TrendingUp,
  Code,
  Users,
  Award,
  Calendar,
  MapPin,
  Target,
} from "lucide-react";

export default function ExperienceSection() {
  const experiences = [
    {
      id: 1,
      type: "current",
      title: "Senior AI Developer & F&O Trader",
      company: "Freelance",
      location: "Noida, India",
      period: "2023 - Present",
      description:
        "Leading AI development projects while maintaining active F&O trading operations. Achieved 94% accuracy rate across 1000+ trades while developing cutting-edge AI solutions for clients.",
      achievements: [
        "94% trading accuracy across 1000+ F&O trades",
        "Developed AI-powered trading algorithms",
        "Managed 15+ freelance AI projects",
        "Generated ₹50L+ in trading profits",
      ],
      technologies: [
        "Python",
        "TensorFlow",
        "Trading APIs",
        "Risk Management",
        "Portfolio Optimization",
      ],
      icon: TrendingUp,
      color: "#00E5FF",
      bgColor: "rgba(0, 229, 255, 0.1)",
    },
    {
      id: 2,
      type: "experience",
      title: "Full Stack Developer",
      company: "Tech Consulting (Contract)",
      location: "Remote",
      period: "2022 - 2023",
      description:
        "Developed enterprise-level web applications and consulted on digital transformation projects for startups and established businesses.",
      achievements: [
        "Built 8+ full-stack applications",
        "Improved client system performance by 40%",
        "Led team of 3 junior developers",
        "Implemented CI/CD pipelines",
      ],
      technologies: [
        "React",
        "Node.js",
        "PostgreSQL",
        "AWS",
        "Docker",
        "GraphQL",
      ],
      icon: Code,
      color: "#6C5CE7",
      bgColor: "rgba(108, 92, 231, 0.1)",
    },
    {
      id: 3,
      type: "achievement",
      title: "Trading Milestone",
      company: "Personal Achievement",
      location: "F&O Markets",
      period: "2023",
      description:
        "Reached significant milestone in trading career with consistent profitability and risk management excellence.",
      achievements: [
        "Crossed 1000 successful trades",
        "Maintained 94% accuracy rate",
        "Zero major losses in 18 months",
        "Developed proprietary trading algorithms",
      ],
      technologies: [
        "Technical Analysis",
        "Risk Management",
        "Algorithmic Trading",
        "Market Psychology",
      ],
      icon: Target,
      color: "#00E5FF",
      bgColor: "rgba(0, 229, 255, 0.1)",
    },
  ];

  const getIconComponent = (IconComp) => {
    return IconComp || Briefcase;
  };

  return (
    <section
      id="experience"
      className="relative py-32 px-6"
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
            Experience & Achievements
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#6C5CE7] to-[#00E5FF] rounded-full mx-auto mb-8"></div>
          <p className="text-xl text-[#9CA3AF] max-w-3xl mx-auto leading-relaxed">
            A journey through professional development, trading excellence, and
            technical innovation
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative">
          {/* Main timeline line */}
          <div className="absolute left-4 lg:left-1/2 lg:-ml-0.5 top-0 bottom-0 w-1 bg-gradient-to-b from-[#6C5CE7] via-[#00E5FF] to-[#FF0080] rounded-full opacity-60"></div>

          {/* Animated glow effect on timeline */}
          <motion.div
            animate={{
              y: [0, 50, 100, 150, 200, 150, 100, 50, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute left-4 lg:left-1/2 lg:-ml-1 w-2 h-8 bg-[#00E5FF] rounded-full blur-sm opacity-80 z-10"
          />

          {/* Experience Items */}
          <div className="space-y-16">
            {experiences.map((exp, index) => {
              const IconComponent = getIconComponent(exp.icon);
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: isLeft ? -100 : 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className={`relative flex items-center ${
                    isLeft ? "lg:flex-row" : "lg:flex-row-reverse"
                  } flex-col lg:gap-16`}
                >
                  {/* Timeline Node */}
                  <div className="absolute left-4 lg:left-1/2 lg:-ml-6 w-12 h-12 z-20">
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      className={`w-full h-full rounded-full flex items-center justify-center border-4 border-white/20 backdrop-blur-md`}
                      style={{
                        background: `linear-gradient(135deg, ${exp.bgColor} 0%, rgba(0,0,0,0.6) 100%)`,
                        boxShadow: `0 0 20px ${exp.color}40`,
                      }}
                    >
                      <IconComponent size={20} style={{ color: exp.color }} />
                    </motion.div>
                  </div>

                  {/* Content Card */}
                  <motion.div
                    whileHover={{
                      scale: 1.02,
                      rotateY: isLeft ? 2 : -2,
                      boxShadow: `0 25px 50px ${exp.color}30`,
                    }}
                    className={`w-full lg:w-5/12 ml-20 lg:ml-0 p-8 rounded-2xl backdrop-blur-md border border-[rgba(255,255,255,0.12)] group transition-all duration-300 ${
                      isLeft ? "lg:text-right" : "lg:text-left"
                    }`}
                    style={{
                      background: `linear-gradient(135deg, ${exp.bgColor} 0%, rgba(0,0,0,0.3) 100%)`,
                    }}
                  >
                    {/* Type Badge */}
                    <div
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-4 border ${
                        isLeft
                          ? "lg:float-right lg:clear-right"
                          : "lg:float-left lg:clear-left"
                      }`}
                      style={{
                        backgroundColor: exp.color + "20",
                        borderColor: exp.color + "40",
                        color: exp.color,
                      }}
                    >
                      {exp.type === "current"
                        ? "🚀 Current"
                        : exp.type === "achievement"
                          ? "🏆 Achievement"
                          : "💼 Experience"}
                    </div>

                    {/* Title & Company */}
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-opacity-90">
                      {exp.title}
                    </h3>
                    <div
                      className="text-lg font-semibold mb-3"
                      style={{ color: exp.color }}
                    >
                      {exp.company}
                    </div>

                    {/* Period & Location */}
                    <div
                      className={`flex items-center gap-4 text-[#9CA3AF] text-sm mb-4 ${
                        isLeft ? "lg:justify-end" : "lg:justify-start"
                      } justify-start`}
                    >
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={14} />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-[#9CA3AF] leading-relaxed mb-6">
                      {exp.description}
                    </p>

                    {/* Key Achievements */}
                    <div className="mb-6">
                      <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                        <Award size={16} style={{ color: exp.color }} />
                        Key Achievements
                      </h4>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: isLeft ? 20 : -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="text-[#9CA3AF] text-sm flex items-start gap-2"
                          >
                            <div
                              className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                              style={{ backgroundColor: exp.color }}
                            />
                            <span>{achievement}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="text-white font-semibold mb-3">
                        Technologies & Skills
                      </h4>
                      <div
                        className={`flex flex-wrap gap-2 ${
                          isLeft ? "lg:justify-end" : "lg:justify-start"
                        } justify-start`}
                      >
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 text-xs rounded-lg bg-[rgba(255,255,255,0.1)] text-[#9CA3AF] border border-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.15)] transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Decorative corner element */}
                    <div
                      className={`absolute top-0 w-16 h-16 rounded-2xl opacity-20 ${
                        isLeft ? "right-0" : "left-0"
                      }`}
                      style={{
                        background: `linear-gradient(135deg, ${exp.color} 0%, transparent 100%)`,
                      }}
                    />
                  </motion.div>

                  {/* Empty space for timeline balance on desktop */}
                  <div className="hidden lg:block w-5/12"></div>
                </motion.div>
              );
            })}
          </div>

          {/* Timeline End Marker */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            className="absolute bottom-0 left-4 lg:left-1/2 lg:-ml-4 w-8 h-8 bg-gradient-to-r from-[#6C5CE7] to-[#00E5FF] rounded-full border-4 border-white/20 z-20"
          />
        </div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20"
        >
          <div className="text-center p-6 rounded-2xl bg-[rgba(255,255,255,0.05)] backdrop-blur-md border border-[rgba(255,255,255,0.12)]">
            <div className="text-3xl font-bold text-[#6C5CE7] mb-2">3+</div>
            <div className="text-[#9CA3AF] text-sm font-semibold">
              Years Experience
            </div>
          </div>

          <div className="text-center p-6 rounded-2xl bg-[rgba(255,255,255,0.05)] backdrop-blur-md border border-[rgba(255,255,255,0.12)]">
            <div className="text-3xl font-bold text-[#00E5FF] mb-2">1000+</div>
            <div className="text-[#9CA3AF] text-sm font-semibold">
              Successful Trades
            </div>
          </div>

          <div className="text-center p-6 rounded-2xl bg-[rgba(255,255,255,0.05)] backdrop-blur-md border border-[rgba(255,255,255,0.12)]">
            <div className="text-3xl font-bold text-[#FF0080] mb-2">94%</div>
            <div className="text-[#9CA3AF] text-sm font-semibold">
              Trading Accuracy
            </div>
          </div>

          <div className="text-center p-6 rounded-2xl bg-[rgba(255,255,255,0.05)] backdrop-blur-md border border-[rgba(255,255,255,0.12)]">
            <div className="text-3xl font-bold text-[#6C5CE7] mb-2">20+</div>
            <div className="text-[#9CA3AF] text-sm font-semibold">
              AI Projects
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
