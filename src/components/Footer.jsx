import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Mail, Heart } from 'lucide-react';
import { socialLinks } from '../data/portfolioData';

const Footer = () => {
  const getIcon = (iconName) => {
    const icons = {
      Github: <Github size={20} />,
      Linkedin: <Linkedin size={20} />,
      Twitter: <Twitter size={20} />,
      Mail: <Mail size={20} />
    };
    return icons[iconName] || <Mail size={20} />;
  };

  return (
    <footer className="section-padding bg-dark-800/50 border-t border-dark-700">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
          <motion.div
            className="text-center md:text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <p className="text-dark-400 text-sm">
              Built with <Heart size={14} className="inline text-red-500 mx-1" /> using React & Tailwind CSS
            </p>
            <p className="text-dark-500 text-xs mt-2">
              © 2024 Mayank Garg. All rights reserved.
            </p>
          </motion.div>

          <motion.div
            className="flex items-center space-x-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {socialLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-dark-400 transition-colors ${link.color}`}
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                {getIcon(link.icon)}
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
