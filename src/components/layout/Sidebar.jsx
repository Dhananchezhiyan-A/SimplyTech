import { useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import logoWhite from '../../assets/logos/simplytech-logo-white.svg';
import Navbar from './Navbar';
import Button from '../common/Button';

const Sidebar = ({ isOpen, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className="fixed right-0 top-0 z-50 flex h-full w-full max-w-sm flex-col bg-nav lg:hidden"
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-between border-b border-nav-border px-5 py-4">
          <Link to="/" onClick={onClose} aria-label="SimplyTech Home">
            <img src={logoWhite} alt="SimplyTech" className="h-10 w-auto" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-white hover:text-white/80"
            aria-label="Close menu"
          >
            <FaTimes className="text-xl" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5">
          <Navbar mobile onNavigate={onClose} />
        </div>
        <div className="border-t border-nav-border p-5">
          <Button to="/contact" variant="nav" className="w-full" onClick={onClose}>
            Get Free Consultation
          </Button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
