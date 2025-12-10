import React from "react";

// Sample gallery images
import interior1 from "../img/interior1.jpg";
import interior2 from "../img/interior2.jpg";
import interior3 from "../img/interior3.avif";
import food1 from "../img/food1.jpg";
import food2 from "../img/food2.jpg";
import food3 from "../img/food3.jpg";
import event1 from "../img/event1.avif";
import event2 from "../img/event2.jpg";
import event3 from "../img/event3.jpg";

// Background image import
import galleryf from "../img/galleryf.avif";

const sections = [
  {
    title: "Restaurant Interior",
    images: [interior1, interior2, interior3],
  },
  {
    title: "Food Photography",
    images: [food1, food2, food3],
  },
  {
    title: "Events & Experiences",
    images: [event1, event2, event3],
  },
];

const Gallery = () => {
  return (
    <div className="text-white font-[Poppins]">
      
      {/* Hero Section with Background Image */}
      <div className="relative">
        {/* Background Image Container */}
        <div 
          className="h-[60vh] md:h-[70vh] bg-cover bg-center bg-no-repeat relative"
          style={{ backgroundImage: `url(${galleryf})` }}
        >
          {/* Light Black Overlay */}
          <div className="absolute inset-0 bg-black/40"></div>
          
          {/* Reduced gradient - only 16px height */}
          <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-[#111] to-transparent"></div>
        </div>
        
        {/* Text Content */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full text-center px-4 z-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#FFD700] tracking-wide">
            Gallery
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-white/95 max-w-2xl mx-auto font-medium">
            Explore our stunning collection of restaurant interiors, food photography, and memorable events
          </p>
        </div>
      </div>

      {/* Gallery Sections */}
      <div className="bg-[#111] pt-4"> {/* Added small padding top */}
        <div className="max-w-7xl mx-auto py-16 md:py-20 px-4 sm:px-6 md:px-12 space-y-16 md:space-y-20">
          {sections.map((section, idx) => (
            <div key={idx}>
              <h2 className="text-3xl sm:text-4xl md:text-4xl font-bold text-[#FFD700] mb-8 md:mb-10 text-center md:text-left">
                {section.title}
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {section.images.map((img, i) => (
                  <div
                    key={i}
                    className="overflow-hidden rounded-3xl shadow-2xl hover:scale-105 hover:shadow-[#FFD700]/50 transition-transform duration-500"
                  >
                    <img
                      src={img}
                      alt={`${section.title} ${i + 1}`}
                      className="w-full h-60 sm:h-64 md:h-72 lg:h-80 object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;