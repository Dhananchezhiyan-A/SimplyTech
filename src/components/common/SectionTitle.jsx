import { motion } from 'framer-motion';
import { cn } from '../../utils/helpers';

const SectionTitle = ({
  subtitle,
  title,
  description,
  align = 'center',
  className,
  dark = false,
}) => {
  const alignClass = {
    center: 'text-center mx-auto',
    left: 'text-left',
  };

  return (
    <motion.div
      className={cn('mb-10 max-w-3xl md:mb-12', alignClass[align], className)}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      {subtitle && (
        <p className={cn(
          'mb-2 text-xs font-semibold uppercase tracking-[0.2em]',
          dark ? 'text-secondary' : 'text-primary',
        )}
        >
          {subtitle}
        </p>
      )}
      <h2 className={cn(
        'text-2xl font-semibold md:text-3xl lg:text-4xl',
        dark ? 'text-white' : 'text-text',
      )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn(
          'mt-4 text-base leading-relaxed md:text-lg',
          dark ? 'text-gray-400' : 'text-muted',
        )}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
};

export default SectionTitle;
