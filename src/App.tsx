import React from 'react';
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from 'react-router-dom';
import Home from './Pages/Home';
import Footer from './Components/Footer';
<<<<<<< HEAD
import AboutUS from './Pages/AboutUs';
=======
import Dashboard from './Pages/Dashboard';
import Login from './Pages/Login';
import Contact from './Pages/Contact';
>>>>>>> 4b81654b330f0a67e0f822bb24c922b4564e12d4


const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/footer" element={<Footer />} />
<<<<<<< HEAD
        <Route path="/AboutUs" element={<AboutUS />} />
=======
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/contact" element={<Contact />} />

>>>>>>> 4b81654b330f0a67e0f822bb24c922b4564e12d4
      </Routes>
    </BrowserRouter>
  );
};

export default App;