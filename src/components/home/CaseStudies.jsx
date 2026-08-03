import { FaQuoteLeft } from 'react-icons/fa';
import SectionTitle from '../common/SectionTitle';
import Card from '../common/Card';
import Button from '../common/Button';
import { caseStudies } from '../../data/caseStudies';

const CaseStudies = () => (
  <section className="section-padding bg-accent section-divider" aria-labelledby="case-studies-heading">
    <div className="container-custom">
      <SectionTitle
        subtitle="Case Studies"
        title="Real Results for Real Businesses"
        description="See how we've helped enterprises transform their operations with technology."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {caseStudies.slice(0, 2).map((study, index) => (
          <Card key={study.id}>
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">{study.industry}</span>
            <h3
              id={index === 0 ? 'case-studies-heading' : undefined}
              className="mt-2 text-xl font-semibold text-text"
            >
              {study.title}
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <div>
                <strong className="text-text">Challenge:</strong>
                <p className="text-muted">{study.challenge}</p>
              </div>
              <div>
                <strong className="text-text">Solution:</strong>
                <p className="text-muted">{study.solution}</p>
              </div>
              <div>
                <strong className="text-text">Results:</strong>
                <ul className="mt-1 list-inside list-disc text-muted">
                  {study.results.map((r) => <li key={r}>{r}</li>)}
                </ul>
              </div>
            </div>
            <blockquote className="mt-4 border-l-2 border-primary pl-4 text-muted">
              <FaQuoteLeft className="mb-2 text-primary opacity-60" aria-hidden="true" />
              <p className="text-sm italic">&ldquo;{study.testimonial}&rdquo;</p>
              <cite className="mt-2 block text-xs font-medium not-italic text-text">— {study.testimonialAuthor}</cite>
            </blockquote>
          </Card>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Button to="/case-studies" variant="outline">View All Case Studies</Button>
      </div>
    </div>
  </section>
);

export default CaseStudies;
