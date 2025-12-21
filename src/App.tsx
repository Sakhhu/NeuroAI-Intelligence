import React from 'react';
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from 'react-router-dom';
import Home from './Pages/Home';
import Footer from './Components/Footer';
import AboutUS from './Pages/AboutUs';
import Dashboard from './Pages/Dashboard';
import Login from './Pages/Login';
import Contact from './Pages/Contact';
import Careers from './Pages/Careers';
<<<<<<< HEAD
import PrivacyPolicy from './Pages/PrivacyPolicy';
=======
import Blog from './Pages/Blog';
import Partners from './Pages/Partners';
<<<<<<< HEAD
import GenomicAnalysis from './Pages/GenomicAnalysis';
import ResearchIntelligence from './Pages/ResearchIntelligence';
=======
>>>>>>> ed3a698df101e066fb77f34340b196122cdb1d5a
>>>>>>> bad392e1a815e24a012a1028b8f1b864d9b63856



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
<<<<<<< HEAD
        <Route path="/privacypolicy" element={<PrivacyPolicy />} />
=======
        <Route path="/blog" element={<Blog />} />
        <Route path="/partners" element={<Partners />} />
<<<<<<< HEAD
        <Route path="/genomicanalysis" element={<GenomicAnalysis />} />
        <Route path="/researchintelligence" element={<ResearchIntelligence />} />
=======
>>>>>>> ed3a698df101e066fb77f34340b196122cdb1d5a
>>>>>>> bad392e1a815e24a012a1028b8f1b864d9b63856
      </Routes>
    </BrowserRouter>
  );
};

export default App;