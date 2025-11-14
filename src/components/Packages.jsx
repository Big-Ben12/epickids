import React from 'react';
import { CheckIcon } from './icons.jsx';

const packagesData = [
  {
    name: "Silver Hero",
    price: "$250",
    duration: "1 Hour Appearance",
    features: [
      "1 Character of Choice",
      "Grand Entrance",
      "Photo Opportunities",
      "Happy Birthday Song",
    ],
  },
  {
    name: "Gold Guardian",
    price: "$400",
    duration: "1.5 Hour Interaction",
    features: [
      "All of Silver Hero, plus:",
      "Interactive Themed Games",
      "Hero Training Session",
      "Special Gift for Birthday Child",
    ],
    popular: true,
  },
  {
    name: "Platinum Avenger",
    price: "$650",
    duration: "2 Hour Grand Event",
    features: [
      "All of Gold Guardian, plus:",
      "Up to 2 Characters",
      "Story Time/Scenario",
      "Assistance with Cake Cutting",
    ],
  },
];

const PackageCard = ({ packageInfo, onPackageSelect }) => {
  const handleBookNow = () => {
    onPackageSelect(packageInfo.name);
  };

  return (
    <div className={`relative rounded-xl p-8 flex flex-col h-full transform transition-all duration-300 shadow-lg ${packageInfo.popular ? 'bg-gray-700 border-2 border-blue-500 shadow-blue-500/40 lg:scale-105' : 'bg-gray-800 border-2 border-transparent hover:-translate-y-2 hover:shadow-blue-500/40'}`}>
      {packageInfo.popular && (
        <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-blue-500 text-white text-sm font-bold uppercase tracking-wider px-4 py-1 rounded-full">
          Most Popular
        </div>
      )}
      <h3 className="font-bangers text-4xl text-center text-white tracking-wider">{packageInfo.name}</h3>
      <p className="text-center text-gray-400 mt-1">{packageInfo.duration}</p>
      <div className="text-center my-6">
        <span className="font-bangers text-6xl text-white">{packageInfo.price}</span>
      </div>
      <div className="border-t border-gray-700 my-4"></div>
      <ul className="space-y-4 text-gray-300 flex-grow">
        {packageInfo.features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <CheckIcon className="h-6 w-6 text-blue-400 mr-3 mt-1 flex-shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <button
          onClick={handleBookNow}
          className={`w-full text-white font-bold py-3 px-8 rounded-full text-lg uppercase tracking-wider transition-colors duration-300 ${packageInfo.popular ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-700 hover:bg-blue-600'}`}
        >
          Book This Plan
        </button>
      </div>
    </div>
  );
};


const Packages = ({ onPackageSelect }) => {
  return (
    <section id="packages" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-bangers text-5xl md:text-6xl text-white tracking-wider">Choose Your Adventure</h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">Perfectly crafted packages for any epic occasion.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 max-w-6xl mx-auto lg:items-center">
          {packagesData.map((pkg, index) => (
            <PackageCard key={index} packageInfo={pkg} onPackageSelect={onPackageSelect} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;