import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/layout/ScrollToTop';
import AppRoutes from './routes/AppRoutes';

const App = () => (
  <HelmetProvider>
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Header />
        <main className="flex-1">
          <AppRoutes />
        </main>
        <Footer />
      </BrowserRouter>
    </ThemeProvider>
  </HelmetProvider>
);

export default App;
