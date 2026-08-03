import { Link } from 'react-router-dom';
import { FaLinkedin, FaTwitter, FaFacebook, FaPhone, FaEnvelope } from 'react-icons/fa';
import logoWhite from '../../assets/logos/simplytech-logo-white.svg';
import { CONTACT, SITE_TAGLINE, SOCIAL_LINKS } from '../../utils/constants';
import { services } from '../../data/services';
import { industries } from '../../data/industries';

const iconMap = { linkedin: FaLinkedin, twitter: FaTwitter, facebook: FaFacebook };

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-nav-border bg-nav text-white" role="contentinfo">
      <div className="container-custom section-padding">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <img src={logoWhite} alt="SimplyTech" className="mb-5 h-12 w-auto md:h-14" loading="lazy" />
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-gray-400">{SITE_TAGLINE}</p>
            <p className="max-w-sm text-sm leading-relaxed text-gray-400">
              Enterprise technology solutions that are clean, smart, and effective.
              Trusted partner for IT consulting, custom software, ERP, CRM, HRMS, security, and AI.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-gray-400">
              {['/', '/about', '/services', '/industries', '/case-studies', '/contact', '/request-quote'].map((path) => (
                <li key={path}>
                  <Link to={path} className="transition-colors hover:text-white">
                    {path === '/' ? 'Home' : path.slice(1).split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Services</h3>
            <ul className="space-y-2.5 text-sm text-gray-400">
              {services.slice(0, 6).map((s) => (
                <li key={s.id}>
                  <Link to={`/services/${s.slug}`} className="transition-colors hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Industries</h3>
            <ul className="space-y-2.5 text-sm text-gray-400">
              {industries.slice(0, 6).map((ind) => (
                <li key={ind.id}>
                  <Link to="/industries" className="transition-colors hover:text-white">
                    {ind.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 grid gap-8 border-t border-nav-border pt-8 md:grid-cols-2">
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Contact</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>{CONTACT.person}</li>
              <li>{CONTACT.company}</li>
              <li>
                <a href={CONTACT.phoneHref} className="flex items-center gap-2 transition-colors hover:text-white">
                  <FaPhone className="text-secondary" /> {CONTACT.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 transition-colors hover:text-white">
                  <FaEnvelope className="text-secondary" /> {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Follow Us</h3>
            <div className="flex gap-3">
              {SOCIAL_LINKS.map((social) => {
                const Icon = iconMap[social.icon];
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center border border-nav-border text-white transition-colors hover:border-white/40 hover:bg-white/5"
                    aria-label={social.name}
                  >
                    <Icon className="text-sm" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-nav-border pt-8 text-sm text-gray-500 sm:flex-row">
          <p>&copy; {year} SimplyTech. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="transition-colors hover:text-white">Privacy Policy</Link>
            <Link to="/terms-conditions" className="transition-colors hover:text-white">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
