import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award, TrendingUp } from 'lucide-react';
import { education } from '../data/portfolioData';
import Card from '../components/Card';
import { useRevealAnimation } from '../hooks/useRevealAnimation';

const Education = () => {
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

  const EducationCard = ({ edu, index }) => {
    const isLeft = index % 2 === 0;
    
    return (
      <motion.div
        variants={itemVariants}
        className={`flex items-center mb-12 ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
      >
        <motion.div
          className="w-full md:w-5/12"
          whileHover={{ scale: 1.02 }}
        >
          <Card glass glow className="h-full">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                  <GraduationCap size={20} className="text-purple-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-dark-50">
                    {edu.degree}
                  </h3>
                  <p className="text-purple-400 font-medium">
                    {edu.institution}
                  </p>
                </div>
              </div>
            </div>

            <p className="text-dark-300 text-sm mb-4">
              {edu.description}
            </p>

            <div className="space-y-2 mb-4">
              {edu.achievements && edu.achievements.map((achievement, achievementIndex) => (
                <div key={achievementIndex} className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 flex-shrink-0" />
                  <p className="text-dark-400 text-xs">{achievement}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-dark-500 text-xs pt-4 border-t border-dark-700">
              <div className="flex items-center space-x-1">
                <Calendar size={12} />
                <span>{edu.period}</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin size={12} />
                <span>{edu.location}</span>
              </div>
            </div>
          </Card>
        </motion.div>

        <div className="w-full md:w-2/12 flex justify-center">
          <div className="relative">
            <motion.div
              className="w-4 h-4 rounded-full border-4 border-dark-800 bg-purple-500"
              whileHover={{ scale: 1.2 }}
            />
            <div className={`absolute top-4 w-0.5 h-20 bg-purple-500/30 ${
              index === education.length - 1 ? 'hidden' : ''
            }`} />
          </div>
        </div>

        <div className="w-full md:w-5/12" />
      </motion.div>
    );
  };

  return (
    <section id="education" className="section-padding">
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
            <span className="gradient-text">Education Journey</span>
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-lg text-dark-400 max-w-2xl mx-auto"
          >
            Academic foundation and continuous learning in computer science and technology
          </motion.p>
        </motion.div>

        {/* Education Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={controls}
        >
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-purple-500/20" />
            {education.map((edu, index) => (
              <EducationCard key={edu.id} edu={edu} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Academic Stats */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="mt-16"
        >
          <motion.div
            variants={itemVariants}
            className="text-center"
          >
            <Card glass glow className="p-8">
              <h3 className="text-2xl font-semibold text-dark-50 mb-6">
                Academic Excellence
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">9.08/10</div>
                  <p className="text-dark-400 text-sm">University CGPA</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">88.4%</div>
                  <p className="text-dark-400 text-sm">Class X Score</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">80.8%</div>
                  <p className="text-dark-400 text-sm">Class XII Score</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
