import { useParams, Link, Navigate } from 'react-router-dom';
import SEO from '../components/seo/SEO';
import Button from '../components/common/Button';
import CTA from '../components/home/CTA';
import { getServiceBySlug } from '../data/services';

const ServiceDetails = () => {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  if (!service) return <Navigate to="/services" replace />;

  const Icon = service.icon;

  return (
    <>
      <SEO
        title={service.title}
        description={service.description}
        path={`/services/${service.slug}`}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: service.title, path: `/services/${service.slug}` },
        ]}
      />

      <section className="page-hero">
        <div className="container-custom">
          <div className="flex items-start gap-6">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white text-primary">
              <Icon className="text-3xl" />
            </div>
            <div>
              <nav aria-label="Breadcrumb" className="mb-2 text-sm text-gray-500">
                <Link to="/" className="hover:text-primary">Home</Link>
                <span className="mx-2">/</span>
                <Link to="/services" className="hover:text-primary">Services</Link>
                <span className="mx-2">/</span>
                <span className="text-text">{service.title}</span>
              </nav>
              <h1 className="text-3xl font-bold text-text md:text-4xl">{service.title}</h1>
              <p className="mt-4 max-w-3xl text-lg text-gray-600">{service.description}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="mb-6 text-2xl font-bold text-text">What We Offer</h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {service.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 rounded-lg border border-gray-100 p-4">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" />
                  <span className="text-gray-700">{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-accent p-8 h-fit">
            <h3 className="mb-4 text-xl font-bold text-text">Get Started</h3>
            <p className="mb-6 text-gray-600">
              Ready to explore {service.title.toLowerCase()} for your organization? Contact our team for a free consultation.
            </p>
            <div className="space-y-3">
              <Button to="/contact" className="w-full">Get Free Consultation</Button>
              <Button to="/request-quote" variant="outline" className="w-full">Request a Quote</Button>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
};

export default ServiceDetails;
