import React, { useRef, useState, useEffect, useCallback } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from './icons.jsx';



const charactersData = [
  { name: "Iron Man", imageUrl: "/promo_images/ironman.jpg" },
  { name: "Batman", imageUrl: "/promo_images/batman.jpg" },
  { name: "Hawkeye", imageUrl: "/promo_images/hawkeye.jpg" },
  { name: "Wonder Woman", imageUrl: "/promo_images/wonderwoman.jpg" },
  { name: "Loki", imageUrl: "/promo_images/loki.jpg" },
  { name: "Wolverine", imageUrl: "/promo_images/wolverine.jpg" },
  { name: "Hulk", imageUrl: "/promo_images/hulk.jpg" },
  { name: "Magneto", imageUrl: "/promo_images/magneto.jpg" },
];

const CharacterCard = ({ character }) => (
  <div className="relative flex-shrink-0 w-64 h-96 rounded-xl overflow-hidden group transform transition-transform duration-300 hover:scale-105 shadow-lg">
    <img src={character.imageUrl} alt={character.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
    <div className="absolute bottom-0 left-0 p-6">
      <h3 className="font-bangers text-4xl text-white tracking-wider" style={{ WebkitTextStroke: '1px #000' }}>{character.name}</h3>
    </div>
  </div>
);

const CharacterCarousel = () => {
  return (
    <section id="characters" className="py-20 bg-gray-800/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="font-bangers text-5xl md:text-6xl text-white tracking-wider">
            Meet Our Heroes
          </h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            A lineup of our legendary characters ready to bring the magic to your event.
          </p>
        </div>

        {/* Centered Row, No Scroll */}
        <div className="flex justify-center flex-wrap gap-10">
          {charactersData.map((character, index) => (
            <CharacterCard key={index} character={character} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CharacterCarousel;