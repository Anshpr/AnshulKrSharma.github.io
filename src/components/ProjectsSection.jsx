import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Github,
  ChevronLeft,
  ChevronRight,
  Eye,
  Star,
  Calendar,
} from "lucide-react";

export default function ProjectsSection() {
  const [currentProject, setCurrentProject] = useState(0);

  const projects = [
    {
      id: 1,
      title: "AI Trading Bot",
      category: "AI & Finance",
      description:
        "Automated trading system using machine learning algorithms for F&O markets with 94% accuracy rate. Features real-time market analysis, risk management, and portfolio optimization.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=2500&q=80",
      technologies: [
        "Python",
        "TensorFlow",
        "Flask",
        "PostgreSQL",
        "Redis",
        "WebSocket",
      ],
      github: "https://github.com/anshulsharma04",
      date: "2024",
      status: "Active",
      metrics: { stars: 124, views: "2.1K", accuracy: "94%" },
    },
    {
      id: 2,
      title: "Portfolio Analytics Dashboard",
      category: "Web Development",
      description:
        "Real-time portfolio tracking dashboard with advanced analytics, risk assessment, and performance visualization. Built with modern React and data visualization libraries.",
      image:
        "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2500&q=80",
      technologies: [
        "React",
        "TypeScript",
        "Node.js",
        "MongoDB",
        "Chart.js",
        "TailwindCSS",
      ],
      github: "https://github.com/anshulsharma04",
      date: "2024",
      status: "Completed",
      metrics: { stars: 89, views: "1.8K", performance: "98%" },
    },
    {
      id: 3,
      title: "Market Sentiment Analyzer",
      category: "AI & Data Science",
      description:
        "NLP-powered sentiment analysis tool that processes financial news, social media, and market data to predict stock movements and trading opportunities.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2500&q=80",
      technologies: [
        "Python",
        "NLP",
        "Transformers",
        "FastAPI",
        "Docker",
        "AWS",
      ],
      github: "https://github.com/anshulsharma04",
      date: "2023",
      status: "Completed",
      metrics: { stars: 156, views: "3.2K", accuracy: "91%" },
    },
    {
      id: 4,
      title: "Freelance Management System",
      category: "Full Stack",
      description:
        "Complete project management platform for freelancers with client management, time tracking, invoicing, and payment integration. Built for scalability and ease of use.",
      image:
        "https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=2500&q=80",
      technologies: [
        "Next.js",
        "PostgreSQL",
        "Prisma",
        "Stripe",
        "NextAuth",
        "Vercel",
      ],
      github: "https://github.com/anshulsharma04",
      date: "2023",
      status: "In Development",
      metrics: { stars: 67, views: "1.2K", users: "500+" },
    },
  ];

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrentProject((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "#00E5FF";
      case "Completed":
        return "#6C5CE7";
      case "In Development":
        return "#FF0080";
      default:
        return "#9CA3AF";
    }
  };

  return (
    <section
      id="projects"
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
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#6C5CE7] to-[#00E5FF] rounded-full mx-auto mb-8"></div>
          <p className="text-xl text-[#9CA3AF] max-w-3xl mx-auto leading-relaxed">
            A showcase of innovative solutions combining AI, finance, and modern
            web technologies
          </p>
        </motion.div>

        {/* Main Project Display */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentProject}
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -300 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12"
            >
              {/* Project Image */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#6C5CE7]/20 to-[#FF0080]/20 rounded-2xl blur-2xl group-hover:blur-xl transition-all duration-300"></div>
                <div className="relative overflow-hidden rounded-2xl border border-[rgba(255,255,255,0.12)] backdrop-blur-md">
                  <img
                    src={projects[currentProject].image}
                    alt={projects[currentProject].title}
                    className="w-full h-80 lg:h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Overlay with quick actions */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-4">
                    <motion.a
                      href={projects[currentProject].github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-3 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white hover:bg-white/30 transition-colors"
                    >
                      <Github size={24} />
                    </motion.a>
                  </div>

                  {/* Status Badge */}
                  <div className="absolute top-4 right-4">
                    <div
                      className="px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md border"
                      style={{
                        backgroundColor:
                          getStatusColor(projects[currentProject].status) +
                          "20",
                        borderColor:
                          getStatusColor(projects[currentProject].status) +
                          "40",
                        color: getStatusColor(projects[currentProject].status),
                      }}
                    >
                      {projects[currentProject].status}
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Details */}
              <div className="space-y-6">
                {/* Category & Date */}
                <div className="flex items-center gap-4 text-sm">
                  <span className="px-3 py-1 rounded-full bg-[#6C5CE7]/20 text-[#6C5CE7] border border-[#6C5CE7]/30">
                    {projects[currentProject].category}
                  </span>
                  <div className="flex items-center gap-2 text-[#9CA3AF]">
                    <Calendar size={14} />
                    <span>{projects[currentProject].date}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-4xl font-bold text-white leading-tight">
                  {projects[currentProject].title}
                </h3>

                {/* Description */}
                <p className="text-lg text-[#9CA3AF] leading-relaxed">
                  {projects[currentProject].description}
                </p>

                {/* Technologies */}
                <div className="space-y-3">
                  <h4 className="text-white font-semibold">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {projects[currentProject].technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-sm rounded-lg bg-[rgba(255,255,255,0.1)] text-[#9CA3AF] border border-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.15)] transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Metrics */}
                <div className="grid grid-cols-3 gap-4 py-4">
                  {Object.entries(projects[currentProject].metrics).map(
                    ([key, value]) => (
                      <div
                        key={key}
                        className="text-center p-3 rounded-xl bg-[rgba(255,255,255,0.05)] backdrop-blur-md border border-[rgba(255,255,255,0.12)]"
                      >
                        <div className="text-2xl font-bold text-[#00E5FF] mb-1">
                          {value}
                        </div>
                        <div className="text-xs text-[#9CA3AF] uppercase tracking-wider">
                          {key}
                        </div>
                      </div>
                    ),
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-4">
                  <motion.a
                    href={projects[currentProject].github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#6C5CE7] to-[#00E5FF] text-white font-semibold hover:shadow-lg hover:shadow-[#6C5CE7]/25 transition-all duration-300"
                  >
                    <Github size={18} />
                    <span>View Code</span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-4 lg:-left-16">
            <motion.button
              onClick={prevProject}
              whileHover={{ scale: 1.1, x: -5 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-full bg-[rgba(255,255,255,0.1)] backdrop-blur-md border border-[rgba(255,255,255,0.2)] text-white hover:bg-[rgba(255,255,255,0.2)] transition-all duration-300"
            >
              <ChevronLeft size={24} />
            </motion.button>
          </div>

          <div className="absolute top-1/2 -translate-y-1/2 -right-4 lg:-right-16">
            <motion.button
              onClick={nextProject}
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-full bg-[rgba(255,255,255,0.1)] backdrop-blur-md border border-[rgba(255,255,255,0.2)] text-white hover:bg-[rgba(255,255,255,0.2)] transition-all duration-300"
            >
              <ChevronRight size={24} />
            </motion.button>
          </div>
        </div>

        {/* Project Thumbnails */}
        <div className="flex justify-center gap-4 mt-12">
          {projects.map((project, index) => (
            <motion.button
              key={project.id}
              onClick={() => setCurrentProject(index)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                index === currentProject
                  ? "border-[#00E5FF] shadow-lg shadow-[#00E5FF]/25"
                  : "border-[rgba(255,255,255,0.2)] hover:border-[rgba(255,255,255,0.4)]"
              }`}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div
                className={`absolute inset-0 transition-all duration-300 ${
                  index === currentProject
                    ? "bg-[#00E5FF]/20"
                    : "bg-black/40 hover:bg-black/20"
                }`}
              />
            </motion.button>
          ))}
        </div>

        {/* View All Projects CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-full bg-transparent border-2 border-[rgba(255,255,255,0.2)] text-white font-semibold hover:bg-[rgba(255,255,255,0.1)] hover:border-[#00E5FF]/50 transition-all duration-300"
          >
            View All Projects
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
