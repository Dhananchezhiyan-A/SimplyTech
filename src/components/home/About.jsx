import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';
import SectionTitle from '../common/SectionTitle';
import Button from '../common/Button';

const highlights = [
  'Enterprise-grade delivery methodology',
  'Certified technology professionals',
  'End-to-end project ownership',
  'Dedicated post-launch support',
  'Security-first architecture',
  'Proven cross-industry expertise',
];

const About = () => (
  <section className="section-padding bg-white section-divider" aria-labelledby="about-heading">
    <div className="container-custom">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <SectionTitle
            subtitle="About SimplyTech"
            title="Your Trusted Enterprise Technology Partner"
            description="We combine deep technical expertise with business acumen to deliver solutions that drive measurable outcomes for enterprises across industries."
            align="left"
            className="mb-6"
          />
          <p className="mb-6 leading-relaxed text-muted">
            At SimplyTech, we believe technology should be clean, smart, and effective. Our team
            partners with organizations to navigate digital transformation — from strategic IT
            consultation to full-scale ERP, CRM, and custom software implementations.
          </p>
          <Button to="/about" variant="outline">Learn More About Us</Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="border border-border bg-accent p-8"
        >
          <h3 id="about-heading" className="mb-6 text-lg font-semibold text-text">Our Specialties</h3>
          <ul className="space-y-4">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <FaCheckCircle className="mt-1 shrink-0 text-secondary" aria-hidden="true" />
                <span className="text-text">{item}</span>
              </li>
            ))}
          </ul>
          <Link to="/services" className="mt-6 inline-block text-sm font-medium text-primary hover:underline">
            Explore our services →
          </Link>
        </motion.div>
      </div>
    </div>
  </section>
);

export default About;
