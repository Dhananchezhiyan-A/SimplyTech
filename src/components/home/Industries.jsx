import SectionTitle from '../common/SectionTitle';
import Card from '../common/Card';
import Button from '../common/Button';
import { industries } from '../../data/industries';

const Industries = () => (
  <section className="section-padding bg-accent section-divider" aria-labelledby="industries-heading">
    <div className="container-custom">
      <SectionTitle
        subtitle="Industries We Serve"
        title="Sector-Specific Expertise"
        description="Deep domain knowledge across key industries enables us to deliver solutions that address real business challenges."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((ind) => {
          const Icon = ind.icon;
          return (
            <Card key={ind.id}>
              <div className="mb-4 flex h-10 w-10 items-center justify-center border border-border bg-white text-secondary">
                <Icon className="text-lg" aria-hidden="true" />
              </div>
              <h3 className="mb-2 font-semibold text-text">{ind.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{ind.description}</p>
            </Card>
          );
        })}
      </div>

      <div className="mt-12 text-center">
        <Button to="/industries">Explore Industries</Button>
      </div>
    </div>
  </section>
);

export default Industries;
