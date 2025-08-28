import { useState } from 'react';
import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { 
  Send, 
  Mail, 
  Phone, 
  MessageSquare, 
  User,
  Github,
  Linkedin,
  Instagram,
  ExternalLink,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const socialLinks = [
    {
      name: 'Instagram',
      icon: Instagram,
      handle: '@anshulsharma_04',
      url: 'https://www.instagram.com/anshulsharma_04?igsh=bzVweDd4cjFkcGVx',
      color: '#E4405F',
      description: 'Follow for daily updates'
    },
    {
      name: 'GitHub',
      icon: Github,
      handle: 'Anshulsharma04',
      url: 'https://github.com/Anshulsharma04',
      color: '#333',
      description: 'Check out my projects'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      handle: 'Anshul Kumar Sharma',
      url: 'https://www.linkedin.com/in/anshul-kumar-sharma-911713261',
      color: '#0A66C2',
      description: 'Professional network'
    }
  ];

  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'sharmaanshul75799@gmail.com',
      href: 'mailto:sharmaanshul75799@gmail.com',
      color: '#00E5FF'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 9756865281',
      href: 'tel:+919756865281',
      color: '#FF0080'
    }
  ];

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
      reset();
    } catch (error) {
      setSubmitStatus('error');
    }
    setIsSubmitting(false);
  };

  return (
    <section 
      id="contact" 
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
            Let's Connect
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#6C5CE7] to-[#00E5FF] rounded-full mx-auto mb-8"></div>
          <p className="text-xl text-[#9CA3AF] max-w-3xl mx-auto leading-relaxed">
            Ready to collaborate on your next AI project or discuss trading strategies? Let's start a conversation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Column - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              {/* Form Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#6C5CE7]/20 to-[#00E5FF]/20 rounded-2xl blur-2xl opacity-60"></div>
              
              {/* Contact Form */}
              <div className="relative p-8 rounded-2xl backdrop-blur-md border border-[rgba(255,255,255,0.12)]">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <MessageSquare className="text-[#00E5FF]" size={28} />
                  Send Message
                </h3>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {/* Name Field */}
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      <User size={16} className="inline mr-2" />
                      Full Name
                    </label>
                    <motion.input
                      whileFocus={{ scale: 1.02, borderColor: '#00E5FF' }}
                      type="text"
                      {...register('name', { required: 'Name is required' })}
                      className="w-full p-4 rounded-xl bg-[rgba(255,255,255,0.05)] backdrop-blur-md border border-[rgba(255,255,255,0.12)] text-white placeholder-[#9CA3AF] focus:border-[#00E5FF] focus:outline-none transition-all duration-300"
                      placeholder="Enter your full name"
                    />
                    {errors.name && (
                      <p className="text-[#FF0080] text-sm mt-2 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      <Mail size={16} className="inline mr-2" />
                      Email Address
                    </label>
                    <motion.input
                      whileFocus={{ scale: 1.02, borderColor: '#00E5FF' }}
                      type="email"
                      {...register('email', { 
                        required: 'Email is required',
                        pattern: { 
                          value: /\S+@\S+\.\S+/, 
                          message: 'Invalid email address' 
                        }
                      })}
                      className="w-full p-4 rounded-xl bg-[rgba(255,255,255,0.05)] backdrop-blur-md border border-[rgba(255,255,255,0.12)] text-white placeholder-[#9CA3AF] focus:border-[#00E5FF] focus:outline-none transition-all duration-300"
                      placeholder="Enter your email address"
                    />
                    {errors.email && (
                      <p className="text-[#FF0080] text-sm mt-2 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  {/* Message Field */}
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      <MessageSquare size={16} className="inline mr-2" />
                      Message
                    </label>
                    <motion.textarea
                      whileFocus={{ scale: 1.02, borderColor: '#00E5FF' }}
                      rows={6}
                      {...register('message', { required: 'Message is required' })}
                      className="w-full p-4 rounded-xl bg-[rgba(255,255,255,0.05)] backdrop-blur-md border border-[rgba(255,255,255,0.12)] text-white placeholder-[#9CA3AF] focus:border-[#00E5FF] focus:outline-none transition-all duration-300 resize-none"
                      placeholder="Tell me about your project or what you'd like to discuss..."
                    />
                    {errors.message && (
                      <p className="text-[#FF0080] text-sm mt-2 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full p-4 rounded-xl font-semibold text-white transition-all duration-300 flex items-center justify-center gap-3 ${
                      isSubmitting 
                        ? 'bg-[#9CA3AF] cursor-not-allowed' 
                        : 'bg-gradient-to-r from-[#6C5CE7] to-[#00E5FF] hover:shadow-lg hover:shadow-[#6C5CE7]/25'
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Send Message
                      </>
                    )}
                  </motion.button>

                  {/* Submit Status */}
                  {submitStatus && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`p-4 rounded-xl flex items-center gap-3 ${
                        submitStatus === 'success' 
                          ? 'bg-[#00E5FF]/20 text-[#00E5FF] border border-[#00E5FF]/30'
                          : 'bg-[#FF0080]/20 text-[#FF0080] border border-[#FF0080]/30'
                      }`}
                    >
                      {submitStatus === 'success' ? (
                        <>
                          <CheckCircle size={18} />
                          Message sent successfully! I'll get back to you soon.
                        </>
                      ) : (
                        <>
                          <AlertCircle size={18} />
                          Something went wrong. Please try again or contact me directly.
                        </>
                      )}
                    </motion.div>
                  )}
                </form>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Contact Info & Social */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            
            {/* Direct Contact Methods */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Direct Contact</h3>
              <div className="space-y-4">
                {contactMethods.map((method) => {
                  const IconComponent = method.icon;
                  return (
                    <motion.a
                      key={method.label}
                      href={method.href}
                      whileHover={{ 
                        scale: 1.02,
                        boxShadow: `0 10px 30px ${method.color}30`
                      }}
                      className="flex items-center gap-4 p-4 rounded-xl bg-[rgba(255,255,255,0.05)] backdrop-blur-md border border-[rgba(255,255,255,0.12)] hover:bg-[rgba(255,255,255,0.08)] transition-all duration-300 group"
                    >
                      <div 
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: method.color + '20' }}
                      >
                        <IconComponent size={20} style={{ color: method.color }} />
                      </div>
                      <div>
                        <div className="text-white font-semibold">{method.label}</div>
                        <div className="text-[#9CA3AF] group-hover:text-white transition-colors">
                          {method.value}
                        </div>
                      </div>
                      <ExternalLink size={16} className="text-[#9CA3AF] ml-auto group-hover:text-white transition-colors" />
                    </motion.a>
                  );
                })}
              </div>
            </div>

            {/* Social Media Links */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Connect on Social</h3>
              <div className="space-y-4">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ 
                        scale: 1.02,
                        boxShadow: `0 10px 30px ${social.color}30`
                      }}
                      className="flex items-center gap-4 p-4 rounded-xl bg-[rgba(255,255,255,0.05)] backdrop-blur-md border border-[rgba(255,255,255,0.12)] hover:bg-[rgba(255,255,255,0.08)] transition-all duration-300 group"
                    >
                      <div 
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: social.color + '20' }}
                      >
                        <IconComponent size={20} style={{ color: social.color }} />
                      </div>
                      <div className="flex-1">
                        <div className="text-white font-semibold">{social.name}</div>
                        <div className="text-[#9CA3AF] text-sm">{social.handle}</div>
                        <div className="text-[#9CA3AF] text-xs">{social.description}</div>
                      </div>
                      <ExternalLink size={16} className="text-[#9CA3AF] group-hover:text-white transition-colors" />
                    </motion.a>
                  );
                })}
              </div>
            </div>

            {/* Additional Info */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-6 rounded-2xl bg-gradient-to-br from-[#6C5CE7]/10 to-[#FF0080]/10 backdrop-blur-md border border-[rgba(255,255,255,0.12)]"
            >
              <h4 className="text-xl font-bold text-white mb-4">Let's Build Something Amazing</h4>
              <p className="text-[#9CA3AF] leading-relaxed mb-4">
                Whether you need AI development, trading consultation, or full-stack web solutions, 
                I'm here to help bring your ideas to life.
              </p>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-[#00E5FF]">24h</div>
                  <div className="text-xs text-[#9CA3AF]">Response Time</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#6C5CE7]">100%</div>
                  <div className="text-xs text-[#9CA3AF]">Client Satisfaction</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}