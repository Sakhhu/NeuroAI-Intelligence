import React from 'react';
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from 'react-router-dom';
import Home from './Pages/Home';
import Footer from './Components/Footer';
import AboutUS from './Pages/AboutUs';

const Login = () => (
  <div className="min-h-screen bg-[#030712] text-white flex items-center justify-center">
    <h1 className="text-3xl font-bold">Login Page</h1>
  </div>
);

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/footer" element={<Footer />} />
        <Route path="/AboutUs" element={<AboutUS />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;