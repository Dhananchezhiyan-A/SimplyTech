import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import SectionTitle from '../common/SectionTitle';
import Card from '../common/Card';
import Button from '../common/Button';
import { services } from '../../data/services';

const Services = () => (
  <section className="section-padding bg-white section-divider" aria-labelledby="services-heading">
    <div className="container-custom">
      <SectionTitle
        subtitle="Our Services"
        title="Comprehensive Enterprise Solutions"
        description="From strategy to implementation, we provide the full spectrum of technology services your organization needs."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <Card key={service.id}>
              <div className="mb-4 flex h-10 w-10 items-center justify-center border border-border bg-accent text-primary">
                <Icon className="text-lg" aria-hidden="true" />
              </div>
              <h3 className="mb-2 font-semibold text-text">{service.title}</h3>
              <p className="mb-4 text-sm leading-relaxed text-muted">{service.shortDescription}</p>
              <ul className="mb-4 space-y-1">
                {service.bullets.slice(0, 3).map((b) => (
                  <li key={b} className="text-xs text-muted before:mr-2 before:content-['—']">{b}</li>
                ))}
              </ul>
              <Link
                to={`/services/${service.slug}`}
                className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                Learn more <FaArrowRight className="text-xs" />
              </Link>
            </Card>
          );
        })}
      </div>

      <div className="mt-12 text-center">
        <Button to="/services" variant="outline">View All Services</Button>
      </div>
    </div>
  </section>
);

export default Services;
