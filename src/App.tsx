import React from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from 'react-router-dom';

import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import ScrollToTop from './Components/ScrollToTop';
import DynamicBackground from './Components/DynamicBackground';

import Home from './Pages/Home';
import Dashboard from './Pages/Dashboard';
import Login from './Pages/Login';
import SignIn from './Pages/SignIn';
import Contact from './Pages/Contact';
import Careers from './Pages/Careers';
import PrivacyPolicy from './Pages/PrivacyPolicy';
import Blog from './Pages/Blog';
import Partners from './Pages/Partners';
import GenomicAnalysis from './Pages/GenomicAnalysis';
import ResearchIntelligence from './Pages/ResearchIntelligence';
import TermsOfService from './Pages/TermsOfService';
import MultiModalProcessing from './Pages/MultiModalProcessing';
import SecurityCompliance from './Pages/SecurityCompliance';
import ApiDocumentation from './Pages/ApiDocumentation';
import CookieSettings from './Pages/CookiesSetting';
import Features from './Pages/Features';
import About from './Pages/AboutUs';
import Research from './Pages/Research';
import Platform from './Pages/Platform';
import GetStarted from './Pages/GetStarted';
const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();

  const showNavFooter = !['/login', '/signin', '/dashboard'].includes(
    location.pathname
  );

  return (
    <div style={{ minHeight: '100vh' }} className="relative">
      <DynamicBackground />
      <div className="relative z-10">
        {showNavFooter && <Navbar />}
        {children}
        {showNavFooter && <Footer />}
      </div>
    </div>
  );
};
const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/genomic-analysis" element={<GenomicAnalysis />} />
          <Route path="/research-intelligence" element={<ResearchIntelligence />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/multi-modal-processing" element={<MultiModalProcessing />} />
          <Route path="/security-compliance" element={<SecurityCompliance />} />
          <Route path="/api-documentation" element={<ApiDocumentation />} />
          <Route path="/cookie-settings" element={<CookieSettings />} />
          <Route path="/features" element={<Features />} />
          <Route path="/research" element={<Research />} />
          <Route path="/platform" element={<Platform />} />
          <Route path="/get-started" element={<GetStarted />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};

export default App;
