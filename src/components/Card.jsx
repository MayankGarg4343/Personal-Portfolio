import { motion } from 'framer-motion';

const Card = ({ 
  children, 
  className = '', 
  hover = true,
  glass = false,
  glow = false,
  ...props 
}) => {
  const baseClasses = 'rounded-xl p-6 transition-all duration-300';
  
  const variants = {
    default: 'bg-dark-800 border border-dark-700',
    glass: 'glass',
    glow: 'bg-dark-800 border border-primary-500/30 hover:shadow-lg hover:shadow-primary-500/20'
  };

  const cardClasses = `${baseClasses} ${variants[glass ? 'glass' : glow ? 'glow' : 'default']} ${className}`;

  const motionProps = hover ? {
    whileHover: { 
      scale: 1.02, 
      y: -5,
      transition: { type: 'spring', stiffness: 300, damping: 20 }
    },
    whileTap: { scale: 0.98 }
  } : {};

  return (
    <motion.div
      className={cardClasses}
      {...motionProps}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;
