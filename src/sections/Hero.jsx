import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Github, Linkedin, Mail, Download, ArrowDown, Code, Database, Server } from 'lucide-react';
import { personalInfo, socialLinks, roles } from '../data/portfolioData';
import Button from '../components/Button';
import { useRevealAnimation } from '../hooks/useRevealAnimation';

const Hero = () => {
  const { ref, controls } = useRevealAnimation();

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

  const getIcon = (iconName) => {
    const icons = {
      Github: <Github size={20} />,
      Linkedin: <Linkedin size={20} />,
      Mail: <Mail size={20} />
    };
    return icons[iconName] || <Mail size={20} />;
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-dark-900 to-dark-900" />
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -50, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Content */}
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={controls}
        className="hero-text-container text-center z-10 relative"
      >
        
        <motion.h1 
          variants={itemVariants}
          className="text-5xl md:text-7xl font-bold mb-6"
        >
          <span className="text-dark-50">Hi, I'm</span>{' '}
          <span className="gradient-text">{personalInfo.name}</span>
        </motion.h1>

        <motion.div variants={itemVariants} className="mb-6 h-8">
          <div className="text-2xl md:text-3xl text-dark-300">
            <TypeAnimation
              sequence={[
                roles[0],
                2000,
                roles[1],
                2000,
                roles[2],
                2000,
                roles[3],
                2000,
                roles[4],
                2000,
              ]}
              wrapper="span"
              repeat={Infinity}
              cursor={true}
            />
          </div>
        </motion.div>

        <motion.p 
          variants={itemVariants}
          className="text-lg md:text-xl text-dark-400 mb-8 max-w-2xl mx-auto"
        >
          {personalInfo.tagline}
        </motion.p>

        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <Button
            onClick={() => scrollToSection('projects')}
            variant="primary"
            size="large"
            icon="arrow"
          >
            View Projects
          </Button>
          <Button
            onClick={() => scrollToSection('contact')}
            variant="secondary"
            size="large"
            icon="arrow"
          >
            Contact Me
          </Button>
          <Button
            href={personalInfo.resume}
            variant="outline"
            size="large"
            icon="arrow"
            target="_blank"
          >
            Download CV
          </Button>
        </motion.div>

        {/* Floating Tech Badges */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {['React', 'Node.js', 'MongoDB', 'Express.js', 'JavaScript'].map((tech, index) => (
            <motion.span
              key={tech}
              className="glass px-4 py-2 rounded-full text-sm text-dark-300 flex items-center space-x-2"
              whileHover={{ 
                scale: 1.1,
                backgroundColor: 'rgba(59, 130, 246, 0.2)',
                borderColor: 'rgba(59, 130, 246, 0.4)'
              }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 + index * 0.1 }}
            >
              {tech === 'React' && <Code size={14} />}
              {tech === 'Node.js' && <Server size={14} />}
              {tech === 'MongoDB' && <Database size={14} />}
              {tech === 'Express.js' && <Server size={14} />}
              {tech === 'JavaScript' && <Code size={14} />}
              <span>{tech}</span>
            </motion.span>
          ))}
        </motion.div>

        <motion.div 
          variants={itemVariants}
          className="flex items-center justify-center space-x-6"
        >
          {socialLinks.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-dark-400 transition-colors ${link.color}`}
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 + index * 0.1 }}
            >
              {getIcon(link.icon)}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <motion.button
          onClick={() => scrollToSection('about')}
          className="text-dark-400 hover:text-primary-400 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ArrowDown size={24} />
        </motion.button>
      </motion.div>
    </section>
  );
};

export default Hero;
