import React from 'react';
import { ShieldCheckIcon, PhoneIcon, EnvelopeIcon } from './icons.jsx';

const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 text-center md:text-left">
          
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 justify-center md:justify-start">
              <ShieldCheckIcon className="h-8 w-8 text-blue-500" />
              <span className="font-bangers text-2xl tracking-wider text-white">EpicKids Cosplay</span>
            </div>
            <p className="mt-4 text-gray-400 max-w-sm mx-auto md:mx-0">
              Bringing your child's favorite characters to life with breathtakingly realistic cosplay for parties, events, and unforgettable memories.
            </p>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-bold text-lg text-white tracking-wider mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center justify-center md:justify-start">
                <PhoneIcon className="w-5 h-5 mr-3 text-blue-400"/>
                <a href="tel:+11234567890" className="text-gray-400 hover:text-white transition-colors">(123) 456-7890</a>
              </li>
              <li className="flex items-center justify-center md:justify-start">
                <EnvelopeIcon className="w-5 h-5 mr-3 text-blue-400"/>
                <a href="mailto:contact@epickidscosplay.com" className="text-gray-400 hover:text-white transition-colors">contact@epickidscosplay.com</a>
              </li>
              <li className="text-gray-500 text-sm mt-2">
                Proudly serving the greater metropolitan area.
              </li>
            </ul>
          </div>
          
          {/* Social Links */}
          <div>
            <h4 className="font-bold text-lg text-white tracking-wider mb-4">Follow Us</h4>
            <div className="flex space-x-4 justify-center md:justify-start">
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Facebook</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Instagram</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">TikTok</a>
            </div>
          </div>

        </div>
        <div className="mt-10 text-center text-gray-500 border-t border-gray-800 pt-8">
          <p>&copy; {new Date().getFullYear()} EpicKids Cosplay. All Rights Reserved. Bringing Imagination to Life.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;