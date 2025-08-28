import { motion } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Instagram, 
  Mail, 
  Phone,
  Heart,
  ArrowUp,
  MapPin
} from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    {
      name: 'GitHub',
      icon: Github,
      url: 'https://github.com/Anshulsharma04',
      color: '#333'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: 'https://www.linkedin.com/in/anshul-kumar-sharma-911713261',
      color: '#0A66C2'
    },
    {
      name: 'Instagram',
      icon: Instagram,
      url: 'https://www.instagram.com/anshulsharma_04?igsh=bzVweDd4cjFkcGVx',
      color: '#E4405F'
    },
    {
      name: 'Email',
      icon: Mail,
      url: 'mailto:sharmaanshul75799@gmail.com',
      color: '#00E5FF'
    },
    {
      name: 'Phone',
      icon: Phone,
      url: 'tel:+919756865281',
      color: '#FF0080'
    }
  ];

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certificates', href: '#certificates' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <footer className="relative bg-[#0A0A0F] border-t border-[rgba(255,255,255,0.12)]">
      
      {/* Neon gradient line at top */}
      <div 
        className="h-1 w-full"
        style={{
          background: 'linear-gradient(90deg, #6C5CE7, #00E5FF, #FF0080, #6C5CE7)',
          animation: 'gradient-shift 3s ease-in-out infinite',
        }}
      />

      <div className="relative py-16 px-6">
        <div className="max-w-7xl mx-auto">
          
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            {/* Brand Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              {/* Logo */}
              <div className="flex items-center gap-3 mb-6">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(90deg, #6C5CE7, #00E5FF, #FF0080)',
                  }}
                >
                  <span className="text-white font-bold text-xl">A</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Anshul Kumar Sharma</h3>
                  <p className="text-sm text-[#9CA3AF]">AI Developer • F&O Trader • Software Engineer</p>
                </div>
              </div>

              {/* Description */}
              <p className="text-[#9CA3AF] leading-relaxed mb-6 max-w-md">
                Passionate about building intelligent solutions and achieving excellence in financial markets. 
                Combining AI innovation with strategic trading expertise.
              </p>

              {/* Location & Stats */}
              <div className="flex items-center gap-6 text-sm text-[#9CA3AF]">
                <div className="flex items-center gap-2">
                  <MapPin size={14} className="text-[#6C5CE7]" />
                  <span>Noida, India</span>
                </div>
                <div className="text-[#00E5FF]">94% Trading Accuracy</div>
                <div className="text-[#FF0080]">1000+ Trades</div>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <motion.a
                      href={link.href}
                      whileHover={{ x: 5, color: '#00E5FF' }}
                      className="text-[#9CA3AF] hover:text-[#00E5FF] transition-colors duration-200"
                    >
                      {link.name}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-bold text-white mb-6">Services</h4>
              <ul className="space-y-3 text-[#9CA3AF]">
                <li>AI Development</li>
                <li>Trading Consultation</li>
                <li>Web Development</li>
                <li>Data Analysis</li>
                <li>Freelance Projects</li>
              </ul>
            </motion.div>
          </div>

          {/* Social Media Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex justify-center mb-12"
          >
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ 
                      scale: 1.1,
                      boxShadow: `0 10px 30px ${social.color}40`
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="w-12 h-12 rounded-full flex items-center justify-center bg-[rgba(255,255,255,0.05)] backdrop-blur-md border border-[rgba(255,255,255,0.12)] hover:border-[rgba(255,255,255,0.3)] transition-all duration-300 group"
                  >
                    <IconComponent 
                      size={20} 
                      className="text-[#9CA3AF] group-hover:text-white transition-colors duration-200" 
                    />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.12)] to-transparent mb-8"></div>

          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Copyright */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 text-[#9CA3AF] text-sm"
            >
              <span>© {currentYear} Anshul Kumar Sharma. Made with</span>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Heart size={14} className="text-[#FF0080] fill-current" />
              </motion.div>
              <span>in India</span>
            </motion.div>

            {/* Back to Top */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(255,255,255,0.05)] backdrop-blur-md border border-[rgba(255,255,255,0.12)] text-[#9CA3AF] hover:text-white hover:bg-[rgba(255,255,255,0.1)] transition-all duration-300"
            >
              <ArrowUp size={16} />
              <span className="text-sm">Back to Top</span>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Floating particles for decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
            className="absolute w-1 h-1 bg-[#6C5CE7] rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Custom CSS for gradient animation */}
      <style jsx>{`
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </footer>
  );
}