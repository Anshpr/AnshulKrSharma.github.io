import { motion } from 'motion/react';
import { MapPin, Calendar, Target, TrendingUp } from 'lucide-react';

// Age calculation function
function getAge(dob) {
  const today = new Date();
  const birthDate = new Date(dob);
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}

export default function AboutSection() {
  const currentAge = getAge("2003-02-04");

  const stats = [
    {
      icon: MapPin,
      label: "Location",
      value: "Noida, India",
      color: "#6C5CE7",
      bgColor: "rgba(108, 92, 231, 0.1)"
    },
    {
      icon: Calendar,
      label: "Age",
      value: `${currentAge} Years`,
      color: "#00E5FF",
      bgColor: "rgba(0, 229, 255, 0.1)"
    },
    {
      icon: Target,
      label: "Accuracy",
      value: "94%",
      color: "#FF0080",
      bgColor: "rgba(255, 0, 128, 0.1)"
    },
    {
      icon: TrendingUp,
      label: "Trades",
      value: "1000+",
      color: "#00E5FF",
      bgColor: "rgba(0, 229, 255, 0.1)"
    }
  ];

  return (
    <section 
      id="about" 
      className="relative py-32 px-6"
      style={{
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left Column - Content */}
          <div className="space-y-8">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                About Me
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-[#6C5CE7] to-[#00E5FF] rounded-full"></div>
            </motion.div>

            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <p className="text-xl text-[#9CA3AF] leading-relaxed">
                I'm a passionate Software Engineer with 3+ years of experience in AI development and financial trading. 
                My journey combines cutting-edge technology with strategic financial insights.
              </p>
              
              <p className="text-lg text-[#9CA3AF] leading-relaxed">
                As a freelancer and F&O trader, I've achieved a remarkable 94% accuracy rate across 1000+ trades, 
                while developing AI-powered solutions that drive innovation and efficiency.
              </p>

              {/* AI Badge */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(108,92,231,0.1)] border border-[rgba(108,92,231,0.3)]"
              >
                <div className="w-2 h-2 bg-[#6C5CE7] rounded-full animate-pulse"></div>
                <span className="text-[#6C5CE7] font-semibold text-sm">AI-Assisted Projects</span>
              </motion.div>
            </motion.div>

            {/* Education Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h3 className="text-2xl font-bold text-white">Education</h3>
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-4 top-4 bottom-0 w-px bg-gradient-to-b from-[#6C5CE7] to-transparent"></div>
                
                {/* Timeline item */}
                <div className="relative flex items-start gap-6">
                  <div className="w-8 h-8 rounded-full bg-[#6C5CE7] flex items-center justify-center z-10">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                  <div className="flex-1 pb-8">
                    <div className="p-6 rounded-2xl bg-[rgba(255,255,255,0.05)] backdrop-blur-md border border-[rgba(255,255,255,0.12)]">
                      <h4 className="text-xl font-bold text-white">Bachelor of Computer Applications (BCA)</h4>
                      <p className="text-[#00E5FF] font-semibold">SD College of Management Studies, Muzaffarnagar</p>
                      <p className="text-[#9CA3AF] text-sm">2021 - 2024</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Stats Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ 
                    scale: 1.05, 
                    rotateY: 5,
                    boxShadow: `0 20px 40px ${stat.color}40`
                  }}
                  className="group relative p-6 rounded-2xl backdrop-blur-md border border-[rgba(255,255,255,0.12)] transition-all duration-300"
                  style={{
                    background: `linear-gradient(135deg, ${stat.bgColor} 0%, rgba(0,0,0,0.2) 100%)`,
                  }}
                >
                  {/* Glow effect on hover */}
                  <div 
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"
                    style={{ backgroundColor: stat.color + '20' }}
                  />
                  
                  <div className="relative z-10">
                    {/* Icon */}
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors duration-300"
                      style={{ backgroundColor: stat.color + '20' }}
                    >
                      <IconComponent size={24} style={{ color: stat.color }} />
                    </div>
                    
                    {/* Value */}
                    <div className="text-3xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300">
                      {stat.value}
                    </div>
                    
                    {/* Label */}
                    <div className="text-[#9CA3AF] text-sm font-medium uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>

                  {/* Corner accent */}
                  <div 
                    className="absolute top-0 right-0 w-16 h-16 rounded-2xl opacity-20"
                    style={{
                      background: `linear-gradient(135deg, ${stat.color} 0%, transparent 100%)`,
                    }}
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}