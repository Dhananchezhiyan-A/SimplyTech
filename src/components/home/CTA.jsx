import { motion } from 'framer-motion';
import Button from '../common/Button';

const CTA = () => (
  <section className="section-padding section-divider" aria-labelledby="cta-heading">
    <div className="container-custom">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="border border-nav-border bg-nav px-8 py-14 text-center md:px-16"
      >
        <h2 id="cta-heading" className="text-2xl font-semibold text-white md:text-3xl">
          Ready to Modernize Your Business?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-gray-400">
          Partner with SimplyTech to transform your technology landscape with clean, smart, and effective solutions.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button to="/contact" variant="white" size="lg">Schedule Demo</Button>
          <Button to="/contact" variant="nav" size="lg">Contact Sales</Button>
        </div>
      </motion.div>
    </div>
  </section>
);

export default CTA;
