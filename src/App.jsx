import { useState } from 'react'

import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import CharacterCarousel from './components/CharacterCarousel.jsx';
import Packages from './components/Packages.jsx';
import Gallery from './components/Gallery.jsx';
import Testimonials from './components/Testimonials.jsx';
import Booking from './components/Booking.jsx';
import Footer from './components/Footer.jsx';

const App = () => {
  const [selectedPackage, setSelectedPackage] = useState('');

  const handlePackageSelect = (packageName) => {
    setSelectedPackage(packageName);
    document.querySelector('#booking')?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  return (
    <div className="bg-gray-900 min-h-screen">
      <Header />
      <main>
        <Hero />
        <Services />
        <CharacterCarousel />
        <Packages onPackageSelect={handlePackageSelect} />
        <Gallery />
        <Testimonials />
        <Booking selectedPackage={selectedPackage} />
      </main>
      <Footer />
    </div>
  );
};

export default App;