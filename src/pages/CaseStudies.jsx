import SEO from '../components/seo/SEO';
import SectionTitle from '../components/common/SectionTitle';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import CTA from '../components/home/CTA';
import { caseStudies } from '../data/caseStudies';
import { FaQuoteLeft } from 'react-icons/fa';

const CaseStudies = () => (
  <>
    <SEO
      title="Case Studies"
      description="Explore SimplyTech case studies showcasing enterprise technology transformations across healthcare, retail, manufacturing, and education."
      path="/case-studies"
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Case Studies', path: '/case-studies' }]}
    />

    <section className="page-hero">
      <div className="container-custom">
        <SectionTitle
          subtitle="Case Studies"
          title="Proven Results Across Industries"
          description="Real-world examples of how we help enterprises achieve their technology goals."
        />
      </div>
    </section>

    <section className="section-padding">
      <div className="container-custom space-y-8">
        {caseStudies.map((study) => (
          <Card key={study.id} hover={false} className="!p-8">
            <div className="grid gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-secondary">{study.industry}</span>
                <h2 className="mt-2 text-2xl font-bold text-text">{study.title}</h2>
                <p className="mt-1 text-sm text-gray-500">Client: {study.client}</p>
                <div className="mt-6 space-y-4">
                  <div>
                    <h3 className="font-semibold text-text">Challenge</h3>
                    <p className="text-gray-600">{study.challenge}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-text">Solution</h3>
                    <p className="text-gray-600">{study.solution}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-text">Results</h3>
                    <ul className="mt-2 list-inside list-disc text-gray-600">
                      {study.results.map((r) => <li key={r}>{r}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
              <blockquote className="rounded-xl bg-accent p-6">
                <FaQuoteLeft className="mb-3 text-primary" />
                <p className="italic text-gray-600">&ldquo;{study.testimonial}&rdquo;</p>
                <cite className="mt-4 block text-sm font-semibold not-italic text-text">— {study.testimonialAuthor}</cite>
              </blockquote>
            </div>
          </Card>
        ))}
      </div>
      <div className="container-custom mt-12 text-center">
        <Button to="/contact">Start Your Success Story</Button>
      </div>
    </section>

    <CTA />
  </>
);

export default CaseStudies;
