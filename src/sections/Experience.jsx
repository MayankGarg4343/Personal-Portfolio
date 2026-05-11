import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar, MapPin, Award, TrendingUp } from 'lucide-react';
import { experience, education } from '../data/portfolioData';
import Card from '../components/Card';
import { useRevealAnimation } from '../hooks/useRevealAnimation';

const Experience = () => {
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

  const TimelineItem = ({ item, type, index }) => {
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
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  type === 'work' ? 'bg-primary-500/20' : 'bg-purple-500/20'
                }`}>
                  {type === 'work' ? (
                    <Briefcase size={20} className="text-primary-400" />
                  ) : (
                    <GraduationCap size={20} className="text-purple-400" />
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-dark-50">
                    {item.title}
                  </h3>
                  <p className="text-primary-400 font-medium">
                    {type === 'work' ? item.company : item.institution}
                  </p>
                </div>
              </div>
            </div>

            <p className="text-dark-300 text-sm mb-4">
              {item.description}
            </p>

            <div className="space-y-2 mb-4">
              {item.achievements && item.achievements.map((achievement, achievementIndex) => (
                <div key={achievementIndex} className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-2 flex-shrink-0" />
                  <p className="text-dark-400 text-xs">{achievement}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-dark-500 text-xs pt-4 border-t border-dark-700">
              <div className="flex items-center space-x-1">
                <Calendar size={12} />
                <span>{item.period}</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin size={12} />
                <span>{item.location}</span>
              </div>
            </div>
          </Card>
        </motion.div>

        <div className="w-full md:w-2/12 flex justify-center">
          <div className="relative">
            <motion.div
              className={`w-4 h-4 rounded-full border-4 border-dark-800 ${
                type === 'work' ? 'bg-primary-500' : 'bg-purple-500'
              }`}
              whileHover={{ scale: 1.2 }}
            />
            <div className={`absolute top-4 w-0.5 h-20 ${
              type === 'work' ? 'bg-primary-500/30' : 'bg-purple-500/30'
            } ${index === (type === 'work' ? experience.length - 1 : education.length - 1) ? 'hidden' : ''}`} />
          </div>
        </div>

        <div className="w-full md:w-5/12" />
      </motion.div>
    );
  };

  return (
    <section id="experience" className="section-padding">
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
            <span className="gradient-text">Experience & Education</span>
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-lg text-dark-400 max-w-2xl mx-auto"
          >
            My professional journey and academic background in technology and development
          </motion.p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="grid md:grid-cols-4 gap-6 mb-16"
        >
          {[
            { icon: <Briefcase size={24} />, label: "Years Experience", value: "3+" },
            { icon: <Award size={24} />, label: "Projects Completed", value: "25+" },
            { icon: <TrendingUp size={24} />, label: "Clients Served", value: "15+" },
            { icon: <GraduationCap size={24} />, label: "Certifications", value: "8+" }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
            >
              <Card glass className="text-center">
                <div className="text-primary-400 mb-3 flex justify-center">
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-dark-50 mb-1">
                  {stat.value}
                </div>
                <div className="text-dark-400 text-sm">
                  {stat.label}
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Work Experience Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="mb-16"
        >
          <motion.h3 
            variants={itemVariants}
            className="text-2xl font-semibold text-dark-50 mb-12 text-center"
          >
            Professional Experience
          </motion.h3>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-primary-500/20" />
            {experience.map((item, index) => (
              <TimelineItem key={item.id} item={item} type="work" index={index} />
            ))}
          </div>
        </motion.div>

        {/* Education Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={controls}
        >
          <motion.h3 
            variants={itemVariants}
            className="text-2xl font-semibold text-dark-50 mb-12 text-center"
          >
            Education & Certifications
          </motion.h3>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-purple-500/20" />
            {education.map((item, index) => (
              <TimelineItem key={item.id} item={item} type="education" index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
