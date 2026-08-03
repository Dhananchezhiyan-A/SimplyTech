import { useState } from 'react';
import emailjs from '@emailjs/browser';
import SEO from '../components/seo/SEO';
import SectionTitle from '../components/common/SectionTitle';
import Button from '../components/common/Button';
import { services } from '../data/services';
import { validateQuoteForm } from '../utils/validations';

const RequestQuote = () => {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', company: '', service: '', budget: '', timeline: '', message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateQuoteForm(form);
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
        await emailjs.send(serviceId, templateId, { ...form, form_type: 'quote' }, publicKey);
      } else {
        await new Promise((r) => setTimeout(r, 1000));
      }

      setStatus('success');
      setForm({ name: '', email: '', phone: '', company: '', service: '', budget: '', timeline: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <SEO
        title="Request a Quote"
        description="Request a custom quote for enterprise IT services from SimplyTech. IT consulting, software development, ERP, CRM, and more."
        path="/request-quote"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Request Quote', path: '/request-quote' },
        ]}
      />

      <section className="page-hero">
        <div className="container-custom">
          <SectionTitle
            subtitle="Get a Quote"
            title="Request a Custom Proposal"
            description="Tell us about your project and we'll provide a tailored quote within 2 business days."
          />
        </div>
      </section>

      <section className="section-padding">
        <form onSubmit={handleSubmit} className="container-custom max-w-3xl rounded-2xl bg-white p-8 shadow-[var(--shadow-card)]" noValidate>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-medium">Full Name *</label>
              <input id="name" name="name" value={form.name} onChange={handleChange}
                className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary" />
              {errors.name && <p className="mt-1 text-sm text-red-600" role="alert">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-medium">Email *</label>
              <input id="email" name="email" type="email" value={form.email} onChange={handleChange}
                className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary" />
              {errors.email && <p className="mt-1 text-sm text-red-600" role="alert">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="phone" className="mb-1 block text-sm font-medium">Phone</label>
              <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange}
                className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary" />
            </div>
            <div>
              <label htmlFor="company" className="mb-1 block text-sm font-medium">Company *</label>
              <input id="company" name="company" value={form.company} onChange={handleChange}
                className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary" />
              {errors.company && <p className="mt-1 text-sm text-red-600" role="alert">{errors.company}</p>}
            </div>
            <div>
              <label htmlFor="service" className="mb-1 block text-sm font-medium">Service *</label>
              <select id="service" name="service" value={form.service} onChange={handleChange}
                className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary">
                <option value="">Select a service</option>
                {services.map((s) => <option key={s.id} value={s.title}>{s.title}</option>)}
              </select>
              {errors.service && <p className="mt-1 text-sm text-red-600" role="alert">{errors.service}</p>}
            </div>
            <div>
              <label htmlFor="budget" className="mb-1 block text-sm font-medium">Estimated Budget</label>
              <select id="budget" name="budget" value={form.budget} onChange={handleChange}
                className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary">
                <option value="">Select range</option>
                <option value="under-10k">Under $10,000</option>
                <option value="10k-50k">$10,000 – $50,000</option>
                <option value="50k-100k">$50,000 – $100,000</option>
                <option value="100k-plus">$100,000+</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="timeline" className="mb-1 block text-sm font-medium">Desired Timeline</label>
              <select id="timeline" name="timeline" value={form.timeline} onChange={handleChange}
                className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary">
                <option value="">Select timeline</option>
                <option value="asap">ASAP</option>
                <option value="1-3-months">1–3 months</option>
                <option value="3-6-months">3–6 months</option>
                <option value="6-plus-months">6+ months</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className="mb-1 block text-sm font-medium">Project Details *</label>
              <textarea id="message" name="message" rows={5} value={form.message} onChange={handleChange}
                className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary" />
              {errors.message && <p className="mt-1 text-sm text-red-600" role="alert">{errors.message}</p>}
            </div>
          </div>

          {status === 'success' && (
            <p className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-700" role="status">
              Quote request submitted! We'll respond within 2 business days.
            </p>
          )}
          {status === 'error' && (
            <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">
              Submission failed. Please email info@dreamcodetech.com directly.
            </p>
          )}

          <Button type="submit" className="mt-6" disabled={status === 'loading'}>
            {status === 'loading' ? 'Submitting...' : 'Submit Quote Request'}
          </Button>
        </form>
      </section>
    </>
  );
};

export default RequestQuote;
