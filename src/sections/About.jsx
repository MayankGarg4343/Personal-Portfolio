import { motion } from 'framer-motion';
import { User, Award, Target, Code, Heart, MapPin, Lightbulb } from 'lucide-react';
import { personalInfo, aboutContent } from '../data/portfolioData';
import Card from '../components/Card';
import { useRevealAnimation } from '../hooks/useRevealAnimation';

const About = () => {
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

  const highlightCards = [
    {
      icon: <Code size={24} />,
      title: "MERN Stack Expert",
      description: "Specialized in MongoDB, Express.js, React.js, and Node.js development"
    },
    {
      icon: <Award size={24} />,
      title: "Problem Solver",
      description: "Strong foundation in Data Structures and Algorithmic thinking"
    },
    {
      icon: <Lightbulb size={24} />,
      title: "Backend Focused",
      description: "Passionate about scalable backend architecture and API design"
    }
  ];

  return (
    <section id="about" className="section-padding bg-dark-800/30">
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
            <span className="gradient-text">About Me</span>
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-lg text-dark-400 max-w-2xl mx-auto"
          >
            Passionate developer crafting digital experiences with modern technologies
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={controls}
            className="space-y-6"
          >
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-semibold text-dark-50 mb-4">
                {personalInfo.tagline}
              </h3>
              <p className="text-dark-300 leading-relaxed mb-6">
                {aboutContent.description}
              </p>
              <Card glass className="mt-6 p-6">
                <div className="flex items-start space-x-3 mb-4">
                  <Heart size={20} className="text-primary-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-lg font-semibold text-dark-50 mb-2">My Approach</h4>
                    <p className="text-dark-300 leading-relaxed">
                      {aboutContent.personality}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-4">
              {aboutContent.highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  className="flex items-start space-x-3"
                  whileHover={{ x: 5 }}
                >
                  <div className="w-6 h-6 rounded-full bg-primary-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-primary-500" />
                  </div>
                  <p className="text-dark-300">{highlight}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap gap-4 pt-4"
            >
              <div className="flex items-center space-x-2 text-dark-400">
                <MapPin size={16} />
                <span className="text-sm">{personalInfo.location}</span>
              </div>
              <div className="flex items-center space-x-2 text-dark-400">
                <User size={16} />
                <span className="text-sm">3+ Years Experience</span>
              </div>
              <div className="flex items-center space-x-2 text-dark-400">
                <Heart size={16} />
                <span className="text-sm">Open to Opportunities</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={controls}
            className="grid md:grid-cols-2 gap-6"
          >
            {highlightCards.map((card, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
              >
                <Card glass hover>
                  <div className="text-primary-400 mb-4">
                    {card.icon}
                  </div>
                  <h4 className="text-lg font-semibold text-dark-50 mb-2">
                    {card.title}
                  </h4>
                  <p className="text-dark-400 text-sm">
                    {card.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Technologies Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="text-center"
        >
          <motion.h3 
            variants={itemVariants}
            className="text-2xl font-semibold text-dark-50 mb-8"
          >
            Technologies I Work With
          </motion.h3>
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-3"
          >
            {['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Git', 'Figma', 'Next.js', 'GraphQL'].map((tech, index) => (
              <motion.span
                key={tech}
                className="glass px-4 py-2 rounded-full text-sm text-dark-300"
                whileHover={{ 
                  scale: 1.1,
                  backgroundColor: 'rgba(59, 130, 246, 0.1)',
                  borderColor: 'rgba(59, 130, 246, 0.3)'
                }}
                whileTap={{ scale: 0.95 }}
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
