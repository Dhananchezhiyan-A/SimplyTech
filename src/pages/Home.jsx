import SEO from '../components/seo/SEO';
import Hero from '../components/home/Hero';
import TrustLogos from '../components/home/TrustLogos';
import About from '../components/home/About';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Services from '../components/home/Services';
import Industries from '../components/home/Industries';
import Process from '../components/home/Process';
import CaseStudies from '../components/home/CaseStudies';
import Testimonials from '../components/home/Testimonials';
import CTA from '../components/home/CTA';
import ContactForm from '../components/home/ContactForm';

const Home = () => (
  <>
    <SEO
      title="Enterprise Technology Solutions"
      description="SimplyTech delivers IT consulting, custom software, ERP, CRM, HRMS, cybersecurity, and AI solutions for enterprises. Clean, smart, effective."
      path="/"
    />
    <Hero />
    <TrustLogos />
    <About />
    <WhyChooseUs />
    <Services />
    <Industries />
    <Process />
    <CaseStudies />
    <Testimonials />
    <CTA />
    <ContactForm />
  </>
);

export default Home;
