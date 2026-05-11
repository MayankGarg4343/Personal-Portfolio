import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle } from 'lucide-react';
import { contactInfo, socialLinks } from '../data/portfolioData';
import Card from '../components/Card';
import Button from '../components/Button';
import { useRevealAnimation } from '../hooks/useRevealAnimation';

const Contact = () => {
  const { ref, controls } = useRevealAnimation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1]
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Create mailto link
    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    const mailtoLink = `mailto:${contactInfo.email}?subject=${subject}&body=${body}`;
    
    // Simulate submission delay
    setTimeout(() => {
      window.open(mailtoLink);
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1000);
  };

  const contactInfoItems = [
    {
      icon: <Mail size={20} />,
      label: "Email",
      value: contactInfo.email,
      href: `mailto:${contactInfo.email}`
    },
    {
      icon: <Phone size={20} />,
      label: "Phone",
      value: contactInfo.phone,
      href: `tel:${contactInfo.phone}`
    },
    {
      icon: <MapPin size={20} />,
      label: "Location",
      value: contactInfo.location,
      href: null
    }
  ];

  return (
    <section id="contact" className="section-padding bg-dark-800/30">
      <div className="container-custom">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="text-center mb-16"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            <span className="gradient-text">Get In Touch</span>
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-lg text-dark-400 max-w-2xl mx-auto"
          >
            I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={controls}
          >
            <motion.div variants={itemVariants}>
              <Card glass glow>
                <h3 className="text-2xl font-semibold text-dark-50 mb-6">
                  Send Me a Message
                </h3>
                
                {isSubmitted ? (
                  <motion.div
                    className="text-center py-8"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
                    <h4 className="text-xl font-semibold text-dark-50 mb-2">
                      Message Sent Successfully!
                    </h4>
                    <p className="text-dark-400">
                      I'll get back to you as soon as possible.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {contactInfo.formFields.map((field) => (
                      <motion.div
                        key={field.name}
                        variants={itemVariants}
                        whileHover={{ scale: 1.02 }}
                      >
                        <label
                          htmlFor={field.name}
                          className="block text-sm font-medium text-dark-300 mb-2"
                        >
                          {field.label}
                        </label>
                        {field.type === 'textarea' ? (
                          <textarea
                            id={field.name}
                            name={field.name}
                            value={formData[field.name]}
                            onChange={handleInputChange}
                            required={field.required}
                            rows={5}
                            className="w-full px-4 py-3 bg-dark-800/50 border border-dark-600 rounded-lg text-dark-50 placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                            placeholder={`Enter your ${field.label.toLowerCase()}`}
                          />
                        ) : (
                          <input
                            id={field.name}
                            name={field.name}
                            type={field.type}
                            value={formData[field.name]}
                            onChange={handleInputChange}
                            required={field.required}
                            className="w-full px-4 py-3 bg-dark-800/50 border border-dark-600 rounded-lg text-dark-50 placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                            placeholder={`Enter your ${field.label.toLowerCase()}`}
                          />
                        )}
                      </motion.div>
                    ))}

                    <motion.div variants={itemVariants}>
                      <Button
                        type="submit"
                        variant="primary"
                        size="large"
                        icon="arrow"
                        disabled={isSubmitting}
                        className="w-full"
                      >
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </Button>
                    </motion.div>
                  </form>
                )}
              </Card>
            </motion.div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={controls}
            className="space-y-8"
          >
            <motion.div variants={itemVariants}>
              <Card glass glow>
                <h3 className="text-2xl font-semibold text-dark-50 mb-6">
                  Contact Information
                </h3>
                
                <div className="space-y-4">
                  {contactInfoItems.map((item, index) => (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      className={`flex items-center space-x-4 p-4 rounded-lg glass hover:bg-white/10 transition-all duration-300 ${
                        item.href ? 'cursor-pointer' : 'cursor-default'
                      }`}
                      whileHover={{ scale: 1.02, x: 5 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="text-primary-400">
                        {item.icon}
                      </div>
                      <div>
                        <div className="text-sm text-dark-400">{item.label}</div>
                        <div className="text-dark-50 font-medium">{item.value}</div>
                      </div>
                    </motion.a>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-dark-700">
                  <div className="flex items-center space-x-2 text-green-400 text-sm">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span>{contactInfo.availability}</span>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card glass glow>
                <h3 className="text-xl font-semibold text-dark-50 mb-4">
                  Let's Connect
                </h3>
                <p className="text-dark-400 mb-6">
                  Follow me on social media to see my latest projects and updates
                </p>
                
                <div className="flex space-x-4">
                  {socialLinks.map((link) => (
                    <motion.a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-12 h-12 rounded-full glass flex items-center justify-center text-dark-400 transition-colors ${link.color}`}
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      whileTap={{ scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                    >
                      {link.name === 'Github' && <span className="text-xl">⚡</span>}
                      {link.name === 'LinkedIn' && <span className="text-xl">💼</span>}
                      {link.name === 'Twitter' && <span className="text-xl">🐦</span>}
                      {link.name === 'Email' && <span className="text-xl">✉️</span>}
                    </motion.a>
                  ))}
                </div>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card glass glow className="text-center">
                <MessageSquare size={32} className="text-primary-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-dark-50 mb-2">
                  Quick Response
                </h3>
                <p className="text-dark-400 text-sm">
                  I typically respond to messages within 24 hours. Looking forward to hearing from you!
                </p>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
