import React from 'react';

const Hero = () => {
  const handleScrollToBooking = (e) => {
    e.preventDefault();
    document.querySelector('#booking')?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  return (
    <section className="relative h-[calc(100vh-80px)] min-h-[500px] flex items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/hero_images/hero1.jpg')" }}></div>
      <div className="absolute inset-0 bg-gray-900/70 backdrop-brightness-75"></div>
      
      <div className="relative z-10 p-8 max-w-4xl mx-auto">
        <h1 className="font-bangers text-6xl md:text-8xl lg:text-9xl text-white tracking-widest" style={{ WebkitTextStroke: '2px #1D4ED8' }}>
          Unleash the Hero
        </h1>
        <p className="mt-4 text-xl md:text-2xl text-gray-200 font-medium max-w-2xl mx-auto">
          We bring your child's favorite characters to life with breathtakingly realistic cosplay for parties, events, and unforgettable memories.
        </p>
        <a 
          href="#booking"
          onClick={handleScrollToBooking}
          className="mt-8 inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-10 rounded-full text-lg uppercase tracking-wider transition-transform transform hover:scale-105 duration-300 shadow-lg shadow-blue-500/50"
        >
          Book An Adventure
        </a>
      </div>
    </section>
  );
};

export default Hero;