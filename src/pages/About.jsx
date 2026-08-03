import { FaCheckCircle } from 'react-icons/fa';
import SEO from '../components/seo/SEO';
import SectionTitle from '../components/common/SectionTitle';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import CTA from '../components/home/CTA';
import { WHY_CHOOSE_US, PROCESS_STEPS } from '../utils/constants';

const About = () => (
  <>
    <SEO
      title="About Us"
      description="Learn about SimplyTech — your trusted enterprise technology partner delivering clean, smart, and effective IT solutions."
      path="/about"
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]}
    />

    <section className="page-hero">
      <div className="container-custom">
        <SectionTitle
          subtitle="About SimplyTech"
          title="Driving Enterprise Digital Transformation"
          description="We are a team of certified technology professionals dedicated to helping enterprises modernize with confidence."
        />
      </div>
    </section>

    <section className="section-padding">
      <div className="container-custom grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 text-2xl font-bold text-text">Our Mission</h2>
          <p className="mb-4 text-gray-600 leading-relaxed">
            SimplyTech exists to make enterprise technology clean, smart, and effective. We bridge the gap
            between business strategy and technical execution, ensuring every solution we deliver creates
            measurable value for our clients.
          </p>
          <p className="text-gray-600 leading-relaxed">
            With over a decade of experience across healthcare, finance, manufacturing, education, and
            government sectors, we understand the unique challenges enterprises face and deliver solutions
            that scale with your ambitions.
          </p>
        </div>
        <div className="rounded-2xl bg-accent p-8">
          <h2 className="mb-4 text-2xl font-bold text-text">Our Values</h2>
          <ul className="space-y-3">
            {['Integrity in every engagement', 'Excellence in delivery', 'Innovation with purpose', 'Partnership beyond projects', 'Security as a foundation'].map((v) => (
              <li key={v} className="flex items-center gap-3">
                <FaCheckCircle className="text-secondary" />
                <span className="text-gray-700">{v}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    <section className="section-padding bg-accent">
      <div className="container-custom">
        <SectionTitle subtitle="Why Us" title="What Sets Us Apart" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item) => (
            <Card key={item.title}>
              <h3 className="mb-2 font-semibold text-text">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>

    <section className="section-padding">
      <div className="container-custom">
        <SectionTitle subtitle="Our Approach" title="How We Work" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROCESS_STEPS.map((step) => (
            <Card key={step.step} hover={false}>
              <span className="text-sm font-bold text-primary">Step {step.step}</span>
              <h3 className="mt-1 font-semibold text-text">{step.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{step.description}</p>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button to="/contact">Work With Us</Button>
        </div>
      </div>
    </section>

    <CTA />
  </>
);

export default About;
