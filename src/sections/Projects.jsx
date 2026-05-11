import { motion } from 'framer-motion';
import { Github, ExternalLink, Star, Calendar, Tag } from 'lucide-react';
import { projects } from '../data/portfolioData';
import Card from '../components/Card';
import Button from '../components/Button';
import { useRevealAnimation } from '../hooks/useRevealAnimation';

const Projects = () => {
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

  const ProjectCard = ({ project, index }) => {
    return (
      <motion.div
        variants={itemVariants}
        whileHover={{ y: -10 }}
        className="group"
      >
        <Card glass glow className="h-full overflow-hidden">
          <div className="relative mb-6 overflow-hidden rounded-lg">
            <div className="aspect-video bg-gradient-to-br from-primary-500/20 to-purple-500/20 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="w-8 h-8 bg-primary-500 rounded" />
                </div>
                <p className="text-dark-400 text-sm">Project Preview</p>
              </div>
            </div>
            
            {project.featured && (
              <motion.div
                className="absolute top-4 right-4 bg-primary-500 text-white px-3 py-1 rounded-full text-xs font-semibold"
                whileHover={{ scale: 1.1 }}
              >
                Featured
              </motion.div>
            )}

            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6"
              whileHover={{ opacity: 1 }}
            >
              <div className="flex space-x-3">
                <Button
                  href={project.githubUrl}
                  variant="primary"
                  size="small"
                  icon="github"
                  target="_blank"
                  className="bg-dark-800/90 backdrop-blur-sm border border-dark-600 hover:bg-dark-700"
                >
                  Code
                </Button>
                <Button
                  href={project.liveUrl}
                  variant="primary"
                  size="small"
                  icon="external"
                  target="_blank"
                  className="bg-dark-800/90 backdrop-blur-sm border border-dark-600 hover:bg-dark-700"
                >
                  Live Demo
                </Button>
              </div>
            </motion.div>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-semibold text-dark-50 mb-2 group-hover:text-primary-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-dark-400 text-sm leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.techStack.slice(0, 4).map((tech, techIndex) => (
                <motion.span
                  key={tech}
                  className="glass px-2 py-1 rounded text-xs text-dark-300"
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
              {project.techStack.length > 4 && (
                <span className="text-dark-500 text-xs">
                  +{project.techStack.length - 4} more
                </span>
              )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-dark-700">
              <div className="flex items-center space-x-4 text-dark-500 text-xs">
                <div className="flex items-center space-x-1">
                  <Github size={12} />
                  <span>GitHub</span>
                </div>
                <div className="flex items-center space-x-1">
                  <ExternalLink size={12} />
                  <span>Live</span>
                </div>
              </div>
              <div className="flex items-center space-x-1 text-yellow-500">
                <Star size={12} />
                <span className="text-xs">Featured</span>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
    );
  };

  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);

  return (
    <section id="projects" className="section-padding bg-dark-800/30">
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
            <span className="gradient-text">Featured Projects</span>
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-lg text-dark-400 max-w-2xl mx-auto"
          >
            A selection of my best work showcasing modern web development skills and innovative solutions
          </motion.p>
        </motion.div>

        {/* Featured Projects */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>

        {/* Other Projects */}
        {otherProjects.length > 0 && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={controls}
          >
            <motion.h3 
              variants={itemVariants}
              className="text-2xl font-semibold text-dark-50 mb-8 text-center"
            >
              Other Notable Projects
            </motion.h3>
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate={controls}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {otherProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index + featuredProjects.length} />
              ))}
            </motion.div>
          </motion.div>
        )}

        {/* Call to Action */}
        <motion.div
          variants={itemVariants}
          className="text-center mt-16"
        >
          <Card glass className="max-w-2xl mx-auto text-center p-8">
            <h3 className="text-2xl font-semibold text-dark-50 mb-4">
              Interested in my work?
            </h3>
            <p className="text-dark-400 mb-6">
              Check out my GitHub repository for more projects and contributions
            </p>
            <Button
              href="https://github.com/MayankGarg4343"
              variant="primary"
              size="large"
              icon="external"
              target="_blank"
            >
              View All Projects
            </Button>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
