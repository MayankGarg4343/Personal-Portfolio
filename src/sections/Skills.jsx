import { motion } from 'framer-motion';
import { Code, Server, Wrench, Brain, Monitor, Database, Star, TrendingUp } from 'lucide-react';
import { skillsCategories } from '../data/portfolioData';
import Card from '../components/Card';
import { useRevealAnimation } from '../hooks/useRevealAnimation';

const Skills = () => {
  const { ref, controls } = useRevealAnimation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.1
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
      Code: <Code size={24} />,
      Server: <Server size={24} />,
      Wrench: <Wrench size={24} />,
      Brain: <Brain size={24} />,
      Monitor: <Monitor size={24} />,
      Database: <Database size={24} />
    };
    return icons[iconName] || <Code size={24} />;
  };

  const SkillBar = ({ skill, index }) => {
    return (
      <motion.div
        variants={itemVariants}
        className="mb-4"
        whileHover={{ x: 5 }}
      >
        <div className="flex justify-between items-center mb-2">
          <span className="text-dark-300 font-medium">{skill.name}</span>
          <div className="flex items-center space-x-2">
            <span className="text-primary-400 text-sm font-semibold">{skill.level}%</span>
            <Star size={14} className="text-yellow-500" />
          </div>
        </div>
        <div className="relative h-2 bg-dark-700 rounded-full overflow-hidden">
          <motion.div
            className={`absolute left-0 top-0 h-full ${skill.color} rounded-full`}
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            transition={{ 
              duration: 1.5, 
              delay: index * 0.1,
              ease: "easeOut"
            }}
            viewport={{ once: true }}
          />
          <motion.div
            className={`absolute left-0 top-0 h-full ${skill.color} rounded-full opacity-50`}
            animate={{
              x: ['0%', '100%'],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
              repeatDelay: 1
            }}
          />
        </div>
      </motion.div>
    );
  };

  return (
    <section id="skills" className="section-padding">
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
            <span className="gradient-text">Skills & Expertise</span>
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-lg text-dark-400 max-w-2xl mx-auto"
          >
            Comprehensive skill set spanning programming languages, frontend/backend development, databases, DSA, and modern tools
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8"
        >
          {Object.entries(skillsCategories).map(([categoryKey, category], categoryIndex) => (
            <motion.div
              key={categoryKey}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
            >
              <Card glass glow className="h-full">
                <div className="flex items-center justify-between mb-6">
                  <div className="text-primary-400">
                    {getIcon(category.icon)}
                  </div>
                  <div className="flex items-center space-x-1 text-primary-400">
                    <TrendingUp size={16} />
                    <span className="text-sm font-semibold">
                      {category.skills.length}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-dark-50 mb-6">
                  {category.title}
                </h3>

                <div className="space-y-1">
                  {category.skills.map((skill, skillIndex) => (
                    <SkillBar 
                      key={skill.name} 
                      skill={skill} 
                      index={categoryIndex * 10 + skillIndex}
                    />
                  ))}
                </div>

                <motion.div
                  className="mt-6 pt-4 border-t border-dark-700"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-dark-400 text-sm">Average Level</span>
                    <span className="text-primary-400 font-semibold">
                      {Math.round(
                        category.skills.reduce((acc, skill) => acc + skill.level, 0) / category.skills.length
                      )}%
                    </span>
                  </div>
                </motion.div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Skills Cloud */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="mt-16 text-center"
        >
          <motion.h3 
            variants={itemVariants}
            className="text-2xl font-semibold text-dark-50 mb-8"
          >
            Additional Technologies
          </motion.h3>
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-3"
          >
            {[
              'Redux', 'Vue.js', 'Angular', 'SASS', 'Bootstrap',
              'Webpack', 'Jest', 'Cypress', 'Docker', 'AWS',
              'Firebase', 'Supabase', 'Prisma', 'GraphQL', 'REST API',
              'WebSockets', 'PWA', 'SEO', 'Agile', 'Scrum'
            ].map((tech, index) => (
              <motion.span
                key={tech}
                className="glass px-3 py-1 rounded-full text-xs text-dark-300 hover:bg-primary-500/10 hover:border-primary-500/30 transition-all duration-300"
                whileHover={{ 
                  scale: 1.1,
                  rotate: Math.random() > 0.5 ? 5 : -5
                }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.05 }}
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

export default Skills;
