import SEO from '../components/seo/SEO';
import SectionTitle from '../components/common/SectionTitle';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import CTA from '../components/home/CTA';
import { industries } from '../data/industries';

const Industries = () => (
  <>
    <SEO
      title="Industries"
      description="SimplyTech serves healthcare, education, manufacturing, retail, finance, logistics, professional services, enterprise, and government."
      path="/industries"
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }]}
    />

    <section className="page-hero">
      <div className="container-custom">
        <SectionTitle
          subtitle="Industries"
          title="Sector-Specific Technology Expertise"
          description="We bring deep domain knowledge to deliver solutions tailored to your industry's unique requirements."
        />
      </div>
    </section>

    <section className="section-padding">
      <div className="container-custom grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {industries.map((ind) => {
          const Icon = ind.icon;
          return (
            <Card key={ind.id}>
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-accent text-secondary">
                <Icon className="text-2xl" />
              </div>
              <h2 className="mb-2 text-xl font-bold text-text">{ind.title}</h2>
              <p className="text-gray-600">{ind.description}</p>
            </Card>
          );
        })}
      </div>
      <div className="container-custom mt-12 text-center">
        <Button to="/contact">Discuss Your Industry Needs</Button>
      </div>
    </section>

    <CTA />
  </>
);

export default Industries;
