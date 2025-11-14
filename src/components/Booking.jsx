import React, { useState, useEffect } from 'react';

const Booking = ({ selectedPackage }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    date: '',
    packageName: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState('idle');

  useEffect(() => {
    if (selectedPackage) {
      setFormData(prevData => ({ ...prevData, packageName: selectedPackage }));
    }
  }, [selectedPackage]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate form submission
    console.log('Form data submitted:', formData);
    setTimeout(() => {
      setFormStatus('submitted');
      setFormData({ name: '', email: '', phone: '', eventType: '', date: '', packageName: '', message: '' });
    }, 1500);
  };

  if (formStatus === 'submitted') {
    return (
      <section id="booking" className="py-20 bg-gray-800/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-bangers text-5xl md:text-6xl text-white tracking-wider">Thank You!</h2>
            <p className="mt-4 text-xl text-green-400">Your request has been sent. We'll be in touch soon to plan your epic event!</p>
        </div>
      </section>
    )
  }

  return (
    <section id="booking" className="py-20 bg-gray-800/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-bangers text-5xl md:text-6xl text-white tracking-wider">Book Your Hero</h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">Ready to make memories? Fill out the form below to get started.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="max-w-3xl mx-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input type="text" name="name" placeholder="Your Name" required className="w-full bg-gray-700 text-white p-4 rounded-lg border border-gray-600 focus:ring-blue-500 focus:border-blue-500" value={formData.name} onChange={handleChange} />
            <input type="email" name="email" placeholder="Your Email" required className="w-full bg-gray-700 text-white p-4 rounded-lg border border-gray-600 focus:ring-blue-500 focus:border-blue-500" value={formData.email} onChange={handleChange} />
          </div>
          <div>
            <input type="tel" name="phone" placeholder="Your Phone Number" required className="w-full bg-gray-700 text-white p-4 rounded-lg border border-gray-600 focus:ring-blue-500 focus:border-blue-500" value={formData.phone} onChange={handleChange} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <select name="eventType" required className="w-full bg-gray-700 text-white p-4 rounded-lg border border-gray-600 focus:ring-blue-500 focus:border-blue-500" value={formData.eventType} onChange={handleChange}>
                <option value="">Select Event Type</option>
                <option value="Birthday Party">Birthday Party</option>
                <option value="Mall Event">Mall Event</option>
                <option value="Photo Session">Photo Session</option>
                <option value="Store Appearance">Store Appearance</option>
                <option value="Other">Other</option>
             </select>
            <input type="date" name="date" required className="w-full bg-gray-700 text-white p-4 rounded-lg border border-gray-600 focus:ring-blue-500 focus:border-blue-500" value={formData.date} onChange={handleChange} />
          </div>
          <div>
            <select name="packageName" required className="w-full bg-gray-700 text-white p-4 rounded-lg border border-gray-600 focus:ring-blue-500 focus:border-blue-500" value={formData.packageName} onChange={handleChange}>
                <option value="">Select a Package</option>
                <option value="Silver Hero">Silver Hero - $250</option>
                <option value="Gold Guardian">Gold Guardian - $400</option>
                <option value="Platinum Avenger">Platinum Avenger - $650</option>
            </select>
          </div>
          <textarea name="message" placeholder="Tell us more about your event..." rows={5} className="w-full bg-gray-700 text-white p-4 rounded-lg border border-gray-600 focus:ring-blue-500 focus:border-blue-500" value={formData.message} onChange={handleChange}></textarea>
          
          <div className="text-center">
            <button type="submit" disabled={formStatus === 'submitting'} className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-500 text-white font-bold py-4 px-12 rounded-full text-lg uppercase tracking-wider transition-all duration-300 shadow-lg shadow-blue-500/50 transform hover:scale-105">
                {formStatus === 'submitting' ? 'Sending...' : 'Request Booking'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Booking;