import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import SEO from '../components/seo/SEO';
import SectionTitle from '../components/common/SectionTitle';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import CTA from '../components/home/CTA';
import { services } from '../data/services';

const Services = () => (
  <>
    <SEO
      title="Services"
      description="Explore SimplyTech enterprise services: IT consultation, website development, custom software, HRMS, ERP, CRM, security, and AI solutions."
      path="/services"
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }]}
    />

    <section className="page-hero">
      <div className="container-custom">
        <SectionTitle
          subtitle="Our Services"
          title="Enterprise Technology Services"
          description="Comprehensive solutions designed to accelerate your digital transformation journey."
        />
      </div>
    </section>

    <section className="section-padding">
      <div className="container-custom grid gap-8 md:grid-cols-2">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <Card key={service.id}>
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-accent text-primary">
                <Icon className="text-2xl" />
              </div>
              <h2 className="mb-2 text-xl font-bold text-text">{service.title}</h2>
              <p className="mb-4 text-gray-600">{service.description}</p>
              <ul className="mb-6 space-y-2">
                {service.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                    {b}
                  </li>
                ))}
              </ul>
              <Link
                to={`/services/${service.slug}`}
                className="inline-flex items-center gap-2 font-semibold text-primary hover:gap-3 transition-all"
              >
                View Details <FaArrowRight />
              </Link>
            </Card>
          );
        })}
      </div>
      <div className="container-custom mt-12 text-center">
        <Button to="/request-quote">Request a Quote</Button>
      </div>
    </section>

    <CTA />
  </>
);

export default Services;
