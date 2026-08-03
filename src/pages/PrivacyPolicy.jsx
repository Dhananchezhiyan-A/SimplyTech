import SEO from '../components/seo/SEO';
import { CONTACT, SITE_NAME } from '../utils/constants';

const PrivacyPolicy = () => (
  <>
    <SEO
      title="Privacy Policy"
      description={`${SITE_NAME} privacy policy. Learn how we collect, use, and protect your personal information.`}
      path="/privacy-policy"
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Privacy Policy', path: '/privacy-policy' },
      ]}
    />

    <section className="page-hero">
      <div className="container-custom">
        <h1 className="text-4xl font-bold text-text">Privacy Policy</h1>
        <p className="mt-2 text-gray-600">Last updated: June 10, 2026</p>
      </div>
    </section>

    <article className="section-padding">
      <div className="container-custom prose prose-gray max-w-3xl">
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-text mb-4">1. Introduction</h2>
          <p className="text-gray-600 leading-relaxed">
            {SITE_NAME} (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is committed to protecting your privacy.
            This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website
            or use our services.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-text mb-4">2. Information We Collect</h2>
          <p className="text-gray-600 leading-relaxed mb-4">We may collect the following types of information:</p>
          <ul className="list-disc pl-6 space-y-2 text-gray-600">
            <li>Personal identification information (name, email, phone number, company name)</li>
            <li>Project and inquiry details submitted through our contact forms</li>
            <li>Technical data (IP address, browser type, device information)</li>
            <li>Usage data (pages visited, time spent, navigation patterns)</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-text mb-4">3. How We Use Your Information</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-600">
            <li>To respond to your inquiries and provide requested services</li>
            <li>To send proposals, quotes, and project-related communications</li>
            <li>To improve our website and services</li>
            <li>To comply with legal obligations</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-text mb-4">4. Data Security</h2>
          <p className="text-gray-600 leading-relaxed">
            We implement appropriate technical and organizational measures to protect your personal information
            against unauthorized access, alteration, disclosure, or destruction.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-text mb-4">5. Contact Us</h2>
          <p className="text-gray-600 leading-relaxed">
            For privacy-related inquiries, contact {CONTACT.person} at{' '}
            <a href={`mailto:${CONTACT.email}`} className="text-primary hover:underline">{CONTACT.email}</a>.
          </p>
        </section>
      </div>
    </article>
  </>
);

export default PrivacyPolicy;
