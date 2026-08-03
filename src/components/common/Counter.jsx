import { useEffect, useState } from 'react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const Counter = ({ value, suffix = '', duration = 2000, label }) => {
  const { ref, isVisible } = useScrollAnimation();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return undefined;

    let start = 0;
    const increment = value / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, value, duration]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl font-semibold text-primary md:text-4xl" aria-live="polite">
        {count}{suffix}
      </div>
      {label && <p className="mt-2 text-sm text-muted">{label}</p>}
    </div>
  );
};

export default Counter;
