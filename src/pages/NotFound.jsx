import { Link } from 'react-router-dom';
import SEO from '../components/seo/SEO';
import Button from '../components/common/Button';

const NotFound = () => (
  <>
    <SEO
      title="Page Not Found"
      description="The page you are looking for does not exist."
      path="/404"
    />
    <section className="flex min-h-[60vh] items-center justify-center section-padding">
      <div className="text-center">
        <p className="text-8xl font-bold text-primary">404</p>
        <h1 className="mt-4 text-3xl font-bold text-text">Page Not Found</h1>
        <p className="mt-4 text-gray-600">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button to="/">Go Home</Button>
          <Button to="/contact" variant="outline">Contact Us</Button>
        </div>
      </div>
    </section>
  </>
);

export default NotFound;
