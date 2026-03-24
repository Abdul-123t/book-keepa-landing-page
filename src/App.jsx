import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
const About = React.lazy(() => import('./components/About'));
const Features = React.lazy(() => import('./components/Features'));
const HowItWorks = React.lazy(() => import('./components/HowItWorks'));
const FAQ = React.lazy(() => import('./components/FAQ'));
const Contact = React.lazy(() => import('./components/Contact'));
const Footer = React.lazy(() => import('./components/Footer'));

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <React.Suspense fallback={<div className="h-20" />}>
        <About />
        <Features />
        <HowItWorks />
        <FAQ />
        <Contact />
        <Footer />
      </React.Suspense>
    </div>
  );
}

export default App;
