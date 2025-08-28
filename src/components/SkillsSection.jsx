import { motion } from 'motion/react';
import { 
  Brain, 
  TrendingUp, 
  Code, 
  BarChart3, 
  Bot, 
  Database, 
  Globe, 
  Smartphone,
  Cloud,
  Shield,
  Zap,
  Layers
} from 'lucide-react';

export default function SkillsSection() {
  const skillCategories = [
    {
      title: "AI & Machine Learning",
      icon: Brain,
      color: "#6C5CE7",
      skills: ["Python", "TensorFlow", "PyTorch", "NLP", "Computer Vision", "Deep Learning"],
      description: "Building intelligent systems that learn and adapt"
    },
    {
      title: "Trading & Finance",
      icon: TrendingUp,
      color: "#FF0080",
      skills: ["F&O Trading", "Technical Analysis", "Risk Management", "Algorithmic Trading", "Market Research"],
      description: "Strategic financial analysis with 94% accuracy"
    },
    {
      title: "Web Development",
      icon: Code,
      color: "#00E5FF",
      skills: ["React", "Node.js", "JavaScript", "TypeScript", "Next.js", "Express"],
      description: "Full-stack solutions from concept to deployment"
    },
    {
      title: "Data Analysis",
      icon: BarChart3,
      color: "#6C5CE7",
      skills: ["SQL", "Python", "Data Visualization", "Statistics", "Excel", "Power BI"],
      description: "Transforming data into actionable insights"
    }
  ];

  const technologies = [
    { name: "Python", level: 95, icon: Bot },
    { name: "JavaScript", level: 90, icon: Code },
    { name: "React", level: 88, icon: Globe },
    { name: "SQL", level: 85, icon: Database },
    { name: "Node.js", level: 82, icon: Layers },
    { name: "Trading", level: 94, icon: TrendingUp },
    { name: "AI/ML", level: 87, icon: Brain },
    { name: "Mobile", level: 75, icon: Smartphone }
  ];

  // Radar chart data for skills visualization
  const radarData = [
    { skill: "AI Development", value: 87, angle: 0 },
    { skill: "Trading", value: 94, angle: 45 },
    { skill: "Web Dev", value: 90, angle: 90 },
    { skill: "Data Analysis", value: 85, angle: 135 },
    { skill: "Mobile Dev", value: 75, angle: 180 },
    { skill: "DevOps", value: 70, angle: 225 },
    { skill: "UI/UX", value: 80, angle: 270 },
    { skill: "Leadership", value: 78, angle: 315 }
  ];

  const polarToCartesian = (centerX, centerY, radius, angleInDegrees) => {
    const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
    return {
      x: centerX + (radius * Math.cos(angleInRadians)),
      y: centerY + (radius * Math.sin(angleInRadians))
    };
  };

  return (
    <section 
      id="skills" 
      className="relative py-32 px-6"
      style={{
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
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
            Skills & Expertise
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#6C5CE7] to-[#00E5FF] rounded-full mx-auto mb-8"></div>
          <p className="text-xl text-[#9CA3AF] max-w-3xl mx-auto leading-relaxed">
            A comprehensive toolkit spanning AI development, financial trading, and full-stack engineering
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          
          {/* Left Column - Skill Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skillCategories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 50, rotateX: -15 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ 
                    scale: 1.05,
                    rotateY: 10,
                    rotateX: 5,
                    boxShadow: `0 25px 50px ${category.color}40`
                  }}
                  className="group relative p-6 rounded-2xl backdrop-blur-md border border-[rgba(255,255,255,0.12)] transition-all duration-300 cursor-pointer"
                  style={{
                    background: `linear-gradient(135deg, ${category.color}15 0%, rgba(0,0,0,0.2) 100%)`,
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {/* Glow effect on hover */}
                  <div 
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"
                    style={{ backgroundColor: category.color + '20' }}
                  />
                  
                  <div className="relative z-10">
                    {/* Icon */}
                    <div 
                      className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                      style={{ backgroundColor: category.color + '20' }}
                    >
                      <IconComponent size={28} style={{ color: category.color }} />
                    </div>
                    
                    {/* Title */}
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-opacity-90">
                      {category.title}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-[#9CA3AF] text-sm mb-4 leading-relaxed">
                      {category.description}
                    </p>
                    
                    {/* Skills List */}
                    <div className="flex flex-wrap gap-2">
                      {category.skills.slice(0, 4).map((skill) => (
                        <span 
                          key={skill}
                          className="px-2 py-1 text-xs rounded-full bg-[rgba(255,255,255,0.1)] text-[#9CA3AF] border border-[rgba(255,255,255,0.1)]"
                        >
                          {skill}
                        </span>
                      ))}
                      {category.skills.length > 4 && (
                        <span className="px-2 py-1 text-xs rounded-full bg-[rgba(255,255,255,0.05)] text-[#6C5CE7]">
                          +{category.skills.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Corner decoration */}
                  <div 
                    className="absolute top-0 right-0 w-20 h-20 rounded-2xl opacity-10 group-hover:opacity-20 transition-opacity duration-300"
                    style={{
                      background: `linear-gradient(135deg, ${category.color} 0%, transparent 100%)`,
                    }}
                  />
                </motion.div>
              );
            })}
          </div>

          {/* Right Column - 3D Radar Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex items-center justify-center"
          >
            <div className="relative w-96 h-96">
              {/* Background circles */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
                {/* Grid circles */}
                {[20, 40, 60, 80, 100].map((percentage) => (
                  <circle
                    key={percentage}
                    cx="200"
                    cy="200"
                    r={percentage * 1.5}
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="1"
                  />
                ))}
                
                {/* Grid lines */}
                {radarData.map((item, index) => {
                  const point = polarToCartesian(200, 200, 150, item.angle);
                  return (
                    <line
                      key={index}
                      x1="200"
                      y1="200"
                      x2={point.x}
                      y2={point.y}
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="1"
                    />
                  );
                })}
                
                {/* Data polygon */}
                <polygon
                  points={radarData.map(item => {
                    const point = polarToCartesian(200, 200, (item.value / 100) * 150, item.angle);
                    return `${point.x},${point.y}`;
                  }).join(' ')}
                  fill="url(#radarGradient)"
                  stroke="#00E5FF"
                  strokeWidth="2"
                  opacity="0.8"
                />
                
                {/* Data points */}
                {radarData.map((item, index) => {
                  const point = polarToCartesian(200, 200, (item.value / 100) * 150, item.angle);
                  return (
                    <motion.circle
                      key={index}
                      cx={point.x}
                      cy={point.y}
                      r="4"
                      fill="#00E5FF"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                    />
                  );
                })}
                
                {/* Gradient definitions */}
                <defs>
                  <radialGradient id="radarGradient" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#6C5CE7" stopOpacity="0.6"/>
                    <stop offset="50%" stopColor="#00E5FF" stopOpacity="0.4"/>
                    <stop offset="100%" stopColor="#FF0080" stopOpacity="0.2"/>
                  </radialGradient>
                </defs>
              </svg>
              
              {/* Labels */}
              {radarData.map((item, index) => {
                const labelPoint = polarToCartesian(200, 200, 180, item.angle);
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.05 }}
                    className="absolute text-xs text-[#9CA3AF] font-semibold"
                    style={{
                      left: `${labelPoint.x - 200}px`,
                      top: `${labelPoint.y - 200}px`,
                      transform: 'translate(50%, 50%)',
                    }}
                  >
                    {item.skill}
                    <div className="text-[#00E5FF] font-bold">{item.value}%</div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Technology Progress Bars */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h3 className="text-3xl font-bold text-white text-center mb-12">Technology Proficiency</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {technologies.map((tech, index) => {
              const IconComponent = tech.icon;
              return (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-[rgba(255,255,255,0.05)] backdrop-blur-md border border-[rgba(255,255,255,0.12)]"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#6C5CE7]/20 flex items-center justify-center">
                    <IconComponent size={20} className="text-[#6C5CE7]" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-white font-semibold">{tech.name}</span>
                      <span className="text-[#00E5FF] text-sm font-bold">{tech.level}%</span>
                    </div>
                    
                    <div className="w-full bg-[rgba(255,255,255,0.1)] rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${tech.level}%` }}
                        transition={{ duration: 1, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="h-2 rounded-full bg-gradient-to-r from-[#6C5CE7] to-[#00E5FF]"
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}