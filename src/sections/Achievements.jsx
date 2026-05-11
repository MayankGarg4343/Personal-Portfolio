import { motion } from 'framer-motion';
import { Trophy, Award, Star, Target } from 'lucide-react';
import { achievements } from '../data/portfolioData';
import Card from '../components/Card';
import { useRevealAnimation } from '../hooks/useRevealAnimation';

const Achievements = () => {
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

  const AchievementCard = ({ achievement, index }) => {
    return (
      <motion.div
        variants={itemVariants}
        whileHover={{ 
          scale: 1.05,
          rotateY: 5,
          transition: { duration: 0.3 }
        }}
        className="group"
      >
        <Card glass glow className="h-full overflow-hidden relative">
          <div className={`absolute inset-0 ${achievement.color} opacity-10`} />
          
          <div className="relative z-10 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-4xl">
                {achievement.icon}
              </div>
              <div className="text-sm text-dark-400 font-semibold">
                {achievement.year}
              </div>
            </div>

            <h3 className="text-xl font-bold text-dark-50 mb-2 group-hover:text-primary-400 transition-colors">
              {achievement.title}
            </h3>
            
            <p className="text-dark-400 text-sm mb-3">
              {achievement.organization}
            </p>
            
            <p className="text-dark-300 text-sm font-medium">
              {achievement.description}
            </p>

            <motion.div
              className="mt-4 pt-4 border-t border-dark-700"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center space-x-2">
                <Trophy size={16} className="text-yellow-500" />
                <span className="text-xs text-dark-400">Achievement Unlocked</span>
              </div>
            </motion.div>
          </div>
        </Card>
      </motion.div>
    );
  };

  return (
    <section id="achievements" className="section-padding bg-dark-800/30">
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
            <span className="gradient-text">Achievements & Recognition</span>
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-lg text-dark-400 max-w-2xl mx-auto"
          >
            Celebrating milestones and recognitions that highlight my journey in technology and innovation
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {achievements.map((achievement, index) => (
            <AchievementCard 
              key={achievement.id} 
              achievement={achievement} 
              index={index}
            />
          ))}
        </motion.div>

        {/* Stats Overview */}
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
                Achievement Highlights
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">Top 50</div>
                  <p className="text-dark-400 text-sm">National Hackathon</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">2nd Place</div>
                  <p className="text-dark-400 text-sm">Frontend Competition</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">4+</div>
                  <p className="text-dark-400 text-sm">Professional Certifications</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
