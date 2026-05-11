import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'medium', 
  icon = null,
  href = null,
  onClick = null,
  target = null,
  className = '',
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-dark-900';
  
  const variants = {
    primary: 'bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:from-primary-600 hover:to-primary-700 hover:shadow-lg hover:shadow-primary-500/25',
    secondary: 'glass text-dark-300 hover:text-white hover:bg-white/20',
    outline: 'border border-primary-500 text-primary-400 hover:bg-primary-500 hover:text-white',
    ghost: 'text-dark-300 hover:text-primary-400 hover:bg-white/10'
  };

  const sizes = {
    small: 'px-4 py-2 text-sm',
    medium: 'px-6 py-3 text-base',
    large: 'px-8 py-4 text-lg'
  };

  const buttonClasses = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

  const getIcon = () => {
    if (icon === 'arrow') return <ArrowRight size={16} className="ml-2" />;
    if (icon === 'external') return <ExternalLink size={16} className="ml-2" />;
    if (icon === 'github') return <Github size={16} className="ml-2" />;
    return null;
  };

  const motionProps = {
    whileHover: { scale: 1.05, y: -2 },
    whileTap: { scale: 0.95 },
    transition: { type: 'spring', stiffness: 400, damping: 25 }
  };

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        className={buttonClasses}
        {...motionProps}
        {...props}
      >
        {children}
        {getIcon()}
      </motion.a>
    );
  }

  return (
    <motion.button
      className={buttonClasses}
      onClick={onClick}
      {...motionProps}
      {...props}
    >
      {children}
      {getIcon()}
    </motion.button>
  );
};

export default Button;
