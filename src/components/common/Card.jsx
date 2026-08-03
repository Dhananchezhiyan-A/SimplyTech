import { motion } from 'framer-motion';
import { cn } from '../../utils/helpers';

const Card = ({
  children,
  className,
  hover = true,
  as: Component = 'div',
  ...props
}) => {
  const baseClasses = cn(
    'corporate-card',
    hover && 'hover:shadow-[var(--shadow-card-hover)]',
    className,
  );

  if (hover) {
    return (
      <motion.div
        className={baseClasses}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.4 }}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <Component className={baseClasses} {...props}>
      {children}
    </Component>
  );
};

export default Card;
