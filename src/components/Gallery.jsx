import React from 'react';

const images = [
  { id: 1, src: "/gallery_images/img1.jpg", alt: "Superhero at a kids party" },
  { id: 2, src: "/gallery_images/img2.jpg", alt: "Princess posing with a child" },
  { id: 3, src: "/gallery_images/img3.jpg", alt: "Video game character in a mall" },
  { id: 4, src: "/gallery_images/img4.jpg", alt: "Action hero high-fiving a kid" },
  { id: 5, src: "/gallery_images/img5.jpg", alt: "Group of heroes together" },
  { id: 6, src: "/gallery_images/img6.jpg", alt: "Fantasy character reading a story" },
  { id: 7, src: "/gallery_images/img7.jpg", alt: "Sci-fi character interacting with families" },
  { id: 8, src: "/gallery_images/img8.jpg", alt: "Close up of a realistic cosplay mask" },
];

const Gallery = () => {
  return (
    <section id="gallery" className="py-20 bg-gray-800/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-bangers text-5xl md:text-6xl text-white tracking-wider">Moments of Magic</h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">See our characters in action, creating unforgettable memories.</p>
        </div>
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {images.map(image => (
            <div key={image.id} className="overflow-hidden rounded-lg break-inside-avoid">
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500 ease-in-out"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;