import React from 'react';
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from 'react-router-dom';
import Home from './Pages/Home';
import Footer from './Components/Footer';
import AboutUS from './Pages/AboutUs';
import Dashboard from './Pages/Dashboard';
import Login from './Pages/Login';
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
import Research from './Pages/Research';
import Platform from './Pages/Platform';
import GetStarted from './Pages/GetStarted';
import ScrollToTop from './Components/ScrollToTop';
import Navbar from './Components/Navbar';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const showNavFooter = [
    '/', '/contact', '/careers', '/blog', '/partners', 
    '/genomic-analysis', '/research-intelligence',
    '/multi-modal-processing', '/api-docs',
    '/features', '/platform', '/research',
    '/get-started'
  ].includes(location.pathname);
  
  return (
    <div className="flex flex-col min-h-screen">
      {showNavFooter && <Navbar />} 
      {children}
      {showNavFooter && <Footer />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/footer" element={<Footer />} />
        <Route path="/AboutUs" element={<AboutUS />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/privacypolicy" element={<PrivacyPolicy />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/partners" element={<Partners />} />
        <Route path="/genomicanalysis" element={<GenomicAnalysis />} />
        <Route path="/researchintelligence" element={<ResearchIntelligence />} />
        <Route path="/termsofservice" element={<TermsOfService />} />
        <Route path="/multimodalprocessing" element={<MultiModalProcessing />} />
        <Route path="/securitycompliance" element={<SecurityCompliance />} />
        <Route path="/apidocumentation" element={<ApiDocumentation />} />
        <Route path="/cookiesettings" element={<CookieSettings />} />
        <Route path="/features" element={<Features />} />
        <Route path="/research" element={<Research />} />
        <Route path="/platform" element={<Platform />} />
        <Route path="/getstarted" element={<GetStarted />} />
        <Route path="ScrollToTop" element={<ScrollToTop />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;