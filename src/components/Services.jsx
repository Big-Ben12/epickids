import React from 'react';
import { CakeIcon, BuildingStorefrontIcon, CameraIcon, StarIcon } from './icons.jsx';

const servicesData = [
  {
    icon: <CakeIcon className="h-12 w-12 text-blue-400" />,
    title: "Event Appearances",
    description: "Our characters make a grand entrance at birthday parties or special events, engaging kids with activities and photo opportunities.",
  },
  {
    icon: <BuildingStorefrontIcon className="h-12 w-12 text-blue-400" />,
    title: "Mall Roaming",
    description: "Attract families and create a magical atmosphere at your shopping center with our heroes and princesses roaming the halls.",
  },
  {
    icon: <CameraIcon className="h-12 w-12 text-blue-400" />,
    title: "Photo Sessions",
    description: "Book a private photo session with our professional characters and photographers for stunning, lifelong memories.",
  },
  {
    icon: <StarIcon className="h-12 w-12 text-blue-400" />,
    title: "Shop Walk-Ins",
    description: "Enhance the customer experience at your store with a surprise visit from a beloved character, creating buzz and excitement.",
  },
];

const ServiceCard = ({ service }) => (
  <div className="bg-gray-800 rounded-xl p-8 transform hover:-translate-y-2 transition-transform duration-300 shadow-lg hover:shadow-blue-500/30">
    <div className="flex items-center justify-center h-20 w-20 rounded-full bg-gray-700 mb-6 mx-auto">
      {service.icon}
    </div>
    <h3 className="text-2xl font-bold text-center text-white mb-3">{service.title}</h3>
    <p className="text-gray-400 text-center leading-relaxed">{service.description}</p>
  </div>
);

const Services = () => {
  return (
    <section id="services" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-bangers text-5xl md:text-6xl text-white tracking-wider">Our Epic Services</h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">We offer a range of packages to make your event truly magical.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesData.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;