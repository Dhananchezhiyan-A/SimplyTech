import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaChevronDown } from 'react-icons/fa';
import { NAV_LINKS } from '../../utils/constants';
import { cn } from '../../utils/helpers';

const Navbar = ({ mobile = false, onNavigate }) => {
  const location = useLocation();
  const [openDropdown, setOpenDropdown] = useState(null);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const handleClick = () => {
    if (onNavigate) onNavigate();
    setOpenDropdown(null);
  };

  const linkClass = (path) =>
    cn(
      'text-[15px] font-medium tracking-wide transition-colors',
      mobile
        ? 'block border-b border-nav-border py-4 text-white/90 hover:text-white'
        : 'text-white/85 hover:text-white',
      isActive(path) && (mobile ? 'text-white' : 'text-white'),
      !mobile && isActive(path) && 'border-b-2 border-white pb-0.5',
    );

  return (
    <nav
      aria-label="Main navigation"
      className={cn(mobile ? 'flex flex-col' : 'flex items-center gap-8 xl:gap-10')}
    >
      {NAV_LINKS.map((link) => (
        <div key={link.label} className="relative group">
          {link.children ? (
            <>
              <button
                type="button"
                className={cn(
                  'flex items-center gap-1.5 text-[15px] font-medium tracking-wide transition-colors',
                  mobile
                    ? 'w-full justify-between border-b border-nav-border py-4 text-white/90 hover:text-white'
                    : 'text-white/85 hover:text-white',
                  isActive(link.path) && 'text-white',
                )}
                onClick={() => mobile && setOpenDropdown(openDropdown === link.label ? null : link.label)}
                aria-expanded={openDropdown === link.label}
                aria-haspopup="true"
              >
                {link.label}
                <FaChevronDown
                  className={cn(
                    'text-[10px] opacity-70',
                    openDropdown === link.label && 'rotate-180',
                  )}
                />
              </button>
              <div
                className={cn(
                  mobile
                    ? openDropdown === link.label ? 'block bg-nav-border/30 pl-4' : 'hidden'
                    : 'absolute left-0 top-full z-50 hidden min-w-[280px] pt-1 group-hover:block group-focus-within:block',
                )}
              >
                <div className="border border-nav-border bg-nav py-1 shadow-lg">
                  {link.children.map((child) => (
                    <Link
                      key={child.path}
                      to={child.path}
                      className="block px-5 py-2.5 text-sm text-white/80 transition-colors hover:bg-white/5 hover:text-white"
                      onClick={handleClick}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <Link to={link.path} className={linkClass(link.path)} onClick={handleClick}>
              {link.label}
            </Link>
          )}
        </div>
      ))}
    </nav>
  );
};

export default Navbar;
