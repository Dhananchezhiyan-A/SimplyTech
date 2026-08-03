import { Link } from 'react-router-dom';
import { cn } from '../../utils/helpers';

const variants = {
  primary: 'bg-primary text-white hover:bg-[#5a63c7] border border-primary',
  secondary: 'bg-secondary text-white hover:bg-[#2da392] border border-secondary',
  outline: 'border border-gray-300 text-text bg-white hover:border-primary hover:text-primary',
  ghost: 'text-text hover:text-primary',
  white: 'bg-white text-nav border border-white hover:bg-gray-100',
  nav: 'border border-white/30 text-white bg-transparent hover:bg-white/10 hover:border-white/50',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
};

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  className,
  type = 'button',
  onClick,
  disabled,
  ...props
}) => {
  const classes = cn(
    'items-center justify-center gap-2 rounded-sm font-medium tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50 disabled:cursor-not-allowed',
    variants[variant],
    sizes[size],
    className,
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled} {...props}>
      {children}
    </button>
  );
};

export default Button;
