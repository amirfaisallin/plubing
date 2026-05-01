import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import QuoteCalculator from './components/QuoteCalculator';
import { Reviews, ServiceArea, Footer, StickyCall } from './components/Reviews';
import AdminDashboard from './pages/AdminDashboard';

function PublicSite() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <QuoteCalculator />
      <Reviews />
      <ServiceArea />
      <Footer />
      <StickyCall />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PublicSite />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
