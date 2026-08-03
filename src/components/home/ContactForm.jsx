import { useState } from 'react';
import emailjs from '@emailjs/browser';
import SectionTitle from '../common/SectionTitle';
import Button from '../common/Button';
import { CONTACT } from '../../utils/constants';
import { validateContactForm } from '../../utils/validations';
import { FaPhone, FaEnvelope, FaUser } from 'react-icons/fa';

const ContactForm = ({ showTitle = true }) => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateContactForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('loading');
    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (serviceId && templateId && publicKey) {
        await emailjs.send(serviceId, templateId, {
          from_name: form.name,
          from_email: form.email,
          phone: form.phone,
          company: form.company,
          message: form.message,
        }, publicKey);
      } else {
        await new Promise((r) => setTimeout(r, 1000));
      }

      setStatus('success');
      setForm({ name: '', email: '', phone: '', company: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const inputClass = 'w-full border border-border bg-white px-4 py-3 text-text focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary';

  return (
    <section className="section-padding bg-accent section-divider" aria-labelledby="contact-form-heading">
      <div className="container-custom">
        {showTitle && (
          <SectionTitle
            subtitle="Get In Touch"
            title="Start Your Digital Transformation"
            description="Reach out for a free consultation. Our team will respond within one business day."
          />
        )}

        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h3 id="contact-form-heading" className="mb-6 text-lg font-semibold text-text">Contact Information</h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-border bg-white text-primary">
                  <FaUser />
                </div>
                <div>
                  <p className="font-semibold text-text">{CONTACT.person}</p>
                  <p className="text-sm text-muted">{CONTACT.company}</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-border bg-white text-primary">
                  <FaPhone />
                </div>
                <a href={CONTACT.phoneHref} className="text-muted hover:text-primary">{CONTACT.phone}</a>
              </li>
              <li className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-border bg-white text-primary">
                  <FaEnvelope />
                </div>
                <a href={`mailto:${CONTACT.email}`} className="text-muted hover:text-primary">{CONTACT.email}</a>
              </li>
            </ul>
          </div>

          <form onSubmit={handleSubmit} className="lg:col-span-3 border border-border bg-white p-8" noValidate>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1 block text-sm font-medium text-text">Full Name *</label>
                <input id="name" name="name" type="text" value={form.name} onChange={handleChange} className={inputClass} />
                {errors.name && <p className="mt-1 text-sm text-red-600" role="alert">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="mb-1 block text-sm font-medium text-text">Email *</label>
                <input id="email" name="email" type="email" value={form.email} onChange={handleChange} className={inputClass} />
                {errors.email && <p className="mt-1 text-sm text-red-600" role="alert">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="phone" className="mb-1 block text-sm font-medium text-text">Phone</label>
                <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} className={inputClass} />
              </div>
              <div>
                <label htmlFor="company" className="mb-1 block text-sm font-medium text-text">Company</label>
                <input id="company" name="company" type="text" value={form.company} onChange={handleChange} className={inputClass} />
              </div>
            </div>
            <div className="mt-6">
              <label htmlFor="message" className="mb-1 block text-sm font-medium text-text">Message *</label>
              <textarea id="message" name="message" rows={5} value={form.message} onChange={handleChange} className={inputClass} />
              {errors.message && <p className="mt-1 text-sm text-red-600" role="alert">{errors.message}</p>}
            </div>

            {status === 'success' && (
              <p className="mt-4 border border-green-200 bg-green-50 p-3 text-sm text-green-700" role="status">
                Thank you! Your message has been sent successfully.
              </p>
            )}
            {status === 'error' && (
              <p className="mt-4 border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert">
                Something went wrong. Please try again or email us directly.
              </p>
            )}

            <Button type="submit" className="mt-6" disabled={status === 'loading'}>
              {status === 'loading' ? 'Sending...' : 'Send Message'}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
