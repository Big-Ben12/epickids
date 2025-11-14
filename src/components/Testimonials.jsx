import React from 'react';
import { QuoteIcon } from './icons.jsx';

const testimonialsData = [
  {
    quote: "Spider-Man was the absolute highlight of my son's 5th birthday! The costume was movie-quality, and he never broke character. The kids were ecstatic!",
    name: "Sarah L.",
    event: "Birthday Party",
  },
  {
    quote: "We hired Captain America for a mall event, and the turnout was incredible. So professional and amazing with all the children. Highly recommend EpicKids Cosplay!",
    name: "Mark T, Event Manager",
    event: "Mall Roaming",
  },
  {
    quote: "The photos we got with Elsa are just magical. Our daughter will cherish them forever. The whole experience was seamless and so worth it.",
    name: "Jessica P.",
    event: "Photo Session",
  },
];

const TestimonialCard = ({ testimonial }) => (
  <div className="bg-gray-800 rounded-xl p-8 flex flex-col h-full transform hover:-translate-y-2 transition-transform duration-300 shadow-lg hover:shadow-blue-500/30">
    <QuoteIcon className="w-12 h-12 text-blue-500 mb-4" />
    <p className="text-gray-300 italic text-lg flex-grow">"{testimonial.quote}"</p>
    <div className="mt-6 border-t border-gray-700 pt-4">
      <p className="font-bold text-white text-xl">{testimonial.name}</p>
      <p className="text-sm text-blue-400 font-medium tracking-wider uppercase">{testimonial.event}</p>
    </div>
  </div>
);

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-bangers text-5xl md:text-6xl text-white tracking-wider">What Our Clients Say</h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">Real stories from happy families and successful events.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;