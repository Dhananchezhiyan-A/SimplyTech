import SEO from '../components/seo/SEO';
import ContactForm from '../components/home/ContactForm';
import { faq } from '../data/faq';
import SectionTitle from '../components/common/SectionTitle';

const Contact = () => (
  <>
    <SEO
      title="Contact Us"
      description="Contact SimplyTech for a free enterprise technology consultation. Karthikeyan Paramasivam — +91 86676 08772 — info@dreamcodetech.com"
      path="/contact"
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }]}
    />

    <section className="page-hero">
      <div className="container-custom text-center">
        <h1 className="text-3xl font-semibold text-text md:text-4xl">Contact Us</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
          Ready to transform your enterprise technology? Get in touch for a free consultation.
        </p>
      </div>
    </section>

    <ContactForm showTitle={false} />

    <section className="section-padding bg-white">
      <div className="container-custom max-w-3xl">
        <SectionTitle subtitle="FAQ" title="Frequently Asked Questions" />
        <div className="space-y-4">
          {faq.map((item) => (
            <details key={item.question} className="group rounded-xl border border-gray-100 p-6">
              <summary className="cursor-pointer font-semibold text-text list-none flex justify-between items-center">
                {item.question}
                <span className="text-primary group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-4 text-gray-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default Contact;
