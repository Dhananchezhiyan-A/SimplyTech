import { motion } from 'framer-motion';
import Button from '../common/Button';
import { SITE_TAGLINE } from '../../utils/constants';

const Hero = () => (
  <section
    className="relative flex min-h-[75vh] items-center border-b border-border bg-white"
    aria-labelledby="hero-heading"
  >
    <div
      className="absolute inset-0 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.95) 40%, rgba(255,255,255,0.75) 70%, rgba(255,255,255,0.5) 100%), url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80')`,
      }}
      role="presentation"
    />
    <div className="container-custom relative z-10 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl"
      >
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-muted">
          {SITE_TAGLINE}
        </p>
        <h1 id="hero-heading" className="text-4xl font-semibold leading-tight text-text md:text-5xl lg:text-[3.25rem] lg:leading-[1.15]">
          Enterprise Technology Solutions That Are Clean, Smart & Effective
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          SimplyTech delivers end-to-end IT consulting, custom software development, ERP, CRM, HRMS,
          cybersecurity, and AI solutions — empowering enterprises to modernize with confidence.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button to="/contact" size="lg">Get Free Consultation</Button>
          <Button to="/request-quote" variant="outline" size="lg">Request a Quote</Button>
        </div>
      </motion.div>
    </div>
  </section>
);

export default Hero;
