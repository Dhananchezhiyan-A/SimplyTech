import SEO from '../components/seo/SEO';
import { CONTACT, SITE_NAME } from '../utils/constants';

const TermsConditions = () => (
  <>
    <SEO
      title="Terms & Conditions"
      description={`${SITE_NAME} terms and conditions governing the use of our website and services.`}
      path="/terms-conditions"
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Terms & Conditions', path: '/terms-conditions' },
      ]}
    />

    <section className="page-hero">
      <div className="container-custom">
        <h1 className="text-4xl font-bold text-text">Terms & Conditions</h1>
        <p className="mt-2 text-gray-600">Last updated: June 10, 2026</p>
      </div>
    </section>

    <article className="section-padding">
      <div className="container-custom max-w-3xl space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-text mb-4">1. Acceptance of Terms</h2>
          <p className="text-gray-600 leading-relaxed">
            By accessing and using the {SITE_NAME} website and services, you agree to be bound by these Terms and Conditions.
            If you do not agree, please do not use our website or services.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-text mb-4">2. Services</h2>
          <p className="text-gray-600 leading-relaxed">
            {SITE_NAME} provides enterprise technology consulting, software development, and implementation services.
            Specific service terms are defined in individual project agreements and statements of work.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-text mb-4">3. Intellectual Property</h2>
          <p className="text-gray-600 leading-relaxed">
            All content on this website, including text, graphics, logos, and software, is the property of {SITE_NAME}
            and is protected by applicable intellectual property laws. Unauthorized use is prohibited.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-text mb-4">4. Limitation of Liability</h2>
          <p className="text-gray-600 leading-relaxed">
            {SITE_NAME} shall not be liable for any indirect, incidental, special, or consequential damages arising
            from the use of our website or services, except as expressly provided in a signed service agreement.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-text mb-4">5. Governing Law</h2>
          <p className="text-gray-600 leading-relaxed">
            These terms shall be governed by and construed in accordance with the laws of India.
            Any disputes shall be subject to the exclusive jurisdiction of courts in India.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-text mb-4">6. Contact</h2>
          <p className="text-gray-600 leading-relaxed">
            For questions about these terms, contact {CONTACT.person} at{' '}
            <a href={`mailto:${CONTACT.email}`} className="text-primary hover:underline">{CONTACT.email}</a>{' '}
            or {CONTACT.phone}.
          </p>
        </section>
      </div>
    </article>
  </>
);

export default TermsConditions;
