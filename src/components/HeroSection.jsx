import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MapPin, Calendar } from 'lucide-react';
import TradingGlobe from './TradingGlobe';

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

export default function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        });
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      return () => container.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  const currentAge = getAge("2003-02-04");

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center px-6 pt-16 pb-20 overflow-hidden"
      style={{
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      {/* Dynamic background gradient based on mouse position */}
      <div 
        className="absolute inset-0 opacity-30 transition-all duration-700"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, 
            rgba(108, 92, 231, 0.3) 0%, 
            rgba(0, 229, 255, 0.2) 40%, 
            rgba(255, 0, 128, 0.1) 70%, 
            transparent 100%)`
        }}
      />

      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Column - Content */}
          <div className="space-y-8 text-center lg:text-left">
            {/* Greeting with animated emoji */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-3 justify-center lg:justify-start"
            >
              <motion.span 
                animate={{ rotate: [0, 15, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="text-4xl"
              >
                🚀
              </motion.span>
              <span className="text-[#9CA3AF] text-lg font-medium">Hi, I'm</span>
            </motion.div>

            {/* Main Headline with Gradient */}
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-5xl lg:text-7xl font-bold leading-tight tracking-tight"
            >
              <span className="text-white">Anshul Kumar </span>
              <span 
                className="bg-clip-text text-transparent"
                style={{
                  background: 'linear-gradient(90deg, #6C5CE7, #00E5FF, #FF0080)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                }}
              >
                Sharma
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-xl lg:text-2xl text-[#9CA3AF] max-w-2xl leading-relaxed"
            >
              AI Engineer | F&O Trader (94% Accuracy, 1000+ Trades) | Software Developer | Freelancer
            </motion.p>

            {/* Stats Chip */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="inline-flex items-center gap-4 px-6 py-3 rounded-full bg-[rgba(255,255,255,0.05)] backdrop-blur-md border border-[rgba(255,255,255,0.12)]"
            >
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-[#00E5FF]" />
                <span className="text-[#9CA3AF] text-sm">Noida</span>
              </div>
              <div className="w-1 h-1 bg-[#9CA3AF] rounded-full"></div>
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-[#FF0080]" />
                <span className="text-[#9CA3AF] text-sm">Age: {currentAge}</span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              {/* Primary CTA */}
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(108, 92, 231, 0.4)" }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-3 px-8 py-4 rounded-full font-semibold text-white transition-all duration-300"
                style={{
                  background: 'linear-gradient(90deg, #6C5CE7, #00E5FF)',
                  boxShadow: '0 10px 30px rgba(108, 92, 231, 0.3)',
                }}
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <span>View Projects</span>
                <ArrowRight size={18} />
              </motion.button>

              {/* Secondary CTA */}
              <motion.button
                whileHover={{ 
                  scale: 1.05,
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  borderColor: '#00E5FF'
                }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-3 px-8 py-4 rounded-full font-semibold text-white border-2 border-[rgba(255,255,255,0.12)] bg-transparent transition-all duration-300"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <span>Contact Me</span>
              </motion.button>
            </motion.div>
          </div>

          {/* Right Column - 3D Trading Globe */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-full blur-3xl opacity-40" 
                style={{
                  background: 'linear-gradient(45deg, #6C5CE7, #00E5FF, #FF0080)',
                  transform: 'scale(1.2)',
                }}
              />
              
              {/* 3D Globe Container */}
              <div className="relative w-96 h-96 lg:w-[500px] lg:h-[500px]">
                <TradingGlobe />
              </div>

              {/* Trading Stats Overlay */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="absolute top-8 -right-4 lg:-right-8 px-4 py-3 rounded-2xl bg-[rgba(0,0,0,0.6)] backdrop-blur-md border border-[rgba(255,255,255,0.12)]"
              >
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#00E5FF]">94%</div>
                  <div className="text-xs text-[#9CA3AF]">Accuracy</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 1.4 }}
                className="absolute bottom-8 -left-4 lg:-left-8 px-4 py-3 rounded-2xl bg-[rgba(0,0,0,0.6)] backdrop-blur-md border border-[rgba(255,255,255,0.12)]"
              >
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#FF0080]">1000+</div>
                  <div className="text-xs text-[#9CA3AF]">Trades</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}