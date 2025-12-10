import React, { useState, useEffect } from "react";
import Findus from "./Findus";

// Images import
import bns from '../img/bns-image.jpg';
import customerReview from '../img/customer-review.jpg';
import chefSpecial from '../img/chef-special.jpeg';
import gallery from '../img/gallery.jpeg';
import pagination1 from '../img/pagination 1.JPG';
import pagination2 from '../img/pagination 2.jpg';
import pagination4 from '../img/pagination 4.jpg';
import pagination5 from '../img/pagination 5.jpg';
import pagination6 from '../img/pagination 6.webp';


const Welcome = () => {
  const [showContent, setShowContent] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Hero images array for pagination
  const heroImages = [
    bns,
    pagination1,
    pagination2,
    pagination4,
    pagination5,
    pagination6,
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 16);

    // Auto slide every 4 seconds
    const interval = setInterval(() => {
      setCurrentSlide((prev) => 
        prev === heroImages.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  // Next slide
  const nextSlide = () => {
    setCurrentSlide((prev) => 
      prev === heroImages.length - 1 ? 0 : prev + 1
    );
  };

  // Previous slide
  const prevSlide = () => {
    setCurrentSlide((prev) => 
      prev === 0 ? heroImages.length - 1 : prev - 1
    );
  };

  // Go to specific slide
  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="relative min-h-screen bg-transparent">
      {/* ============ HERO SECTION WITH PAGINATION ============ */}
      <div className="relative h-screen">
        {/* Background Images with Fade Transition */}
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-700 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <div
              className="relative h-screen bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${image})` }}
            >
              <div className="absolute top-0 left-0 w-full h-full bg-black/60"></div>

              {/* ORIGINAL HERO CONTENT - NO CHANGES */}
              <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4 sm:px-6 md:px-10">
                <h1
                  className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif mb-6 tracking-tight transition-all duration-700 ${
                    showContent ? "animate-fadeInUp" : "opacity-0 translate-y-4"
                  }`}
                >
                  Where{" "}
                  <span className="text-[#D4B07A] italic">Taste</span> Meets{" "}
                  <span className="text-[#D4B07A] italic">Elegance</span>
                </h1>

                <p
                  className={`text-sm sm:text-base md:text-lg lg:text-xl max-w-xs sm:max-w-lg md:max-w-xl lg:max-w-2xl mb-6 font-light leading-relaxed transition-all duration-700 delay-150 ${
                    showContent ? "animate-fadeInUp" : "opacity-0 translate-y-4"
                  }`}
                >
                  Experience world-class dining in a luxurious atmosphere. A journey
                  of flavors crafted by our master chefs.
                </p>

                <button
                  className={`px-5 py-3 sm:px-7 sm:py-3 md:px-6 md:py-3 bg-[#cba366] text-black font-semibold rounded-lg shadow-lg hover:bg-[#bc8b4c] transition-all duration-700 delay-100 ${
                    showContent ? "animate-fadeInUp" : "opacity-0 translate-y-4"
                  }`}
                >
                  Book a Table
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* ============ PAGINATION CONTROLS ============ */}
        
        {/* Left Arrow - Simple & Clean */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/40 text-white rounded-full flex items-center justify-center hover:bg-black/70 transition-all duration-300 z-20 backdrop-blur-sm"
        >
          ‹
        </button>

        {/* Right Arrow - Simple & Clean */}
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/40 text-white rounded-full flex items-center justify-center hover:bg-black/70 transition-all duration-300 z-20 backdrop-blur-sm"
        >
          ›
        </button>

        {/* Dots Pagination - Bottom Center */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? "bg-[#D4B07A] w-8" 
                  : "bg-white/60 hover:bg-white"
              }`}
            />
          ))}
        </div>

        {/* Optional: Slide Counter */}
        <div className="absolute bottom-8 right-8 text-white bg-black/40 px-3 py-1 rounded text-sm backdrop-blur-sm z-20">
          {currentSlide + 1} / {heroImages.length}
        </div>
      </div>

      {/* ============ HIGHLIGHTS SECTION (NO CHANGES) ============ */}
      <section className="relative bg-white py-14 px-4 sm:px-8 md:px-20 text-center">
        <h2
          className={`text-2xl sm:text-3xl md:text-4xl font-serif text-gray-800 mb-10 transform transition-all duration-1000 ease-out delay-400 ${
            showContent ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          Highlights of <span className="text-[#D4B07A]">Bite N Spice</span> Haven
        </h2>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 md:gap-12">
          {/* Chef Special */}
          <div
            className={`group p-5 sm:p-6 bg-gray-50 shadow-lg rounded-lg transform transition-all duration-1000 ease-out delay-500 ${
              showContent ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="overflow-hidden rounded-lg">
              <img
                src={chefSpecial}
                alt="Chef's Special"
                className="rounded-lg mb-4 h-40 sm:h-48 w-full object-cover transform transition duration-700 group-hover:scale-110"
              />
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold mb-2 text-gray-800">
              Chef's Specials
            </h3>
            <p className="text-gray-600">
              Curated dishes by our award-winning chefs, blending tradition with
              innovation.
            </p>
          </div>

          {/* Gallery */}
          <div
            className={`group p-5 sm:p-6 bg-gray-50 shadow-lg rounded-lg transform transition-all duration-1000 ease-out delay-600 ${
              showContent ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="overflow-hidden rounded-lg">
              <img
                src={gallery}
                alt="Gallery"
                className="rounded-lg mb-4 h-40 sm:h-48 w-full object-cover transform transition duration-700 group-hover:scale-110"
              />
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold mb-2 text-gray-800">
              Gallery
            </h3>
            <p className="text-gray-600">
              A sneak peek into our luxurious ambiance and elegant dining setup.
            </p>
          </div>

          {/* Customer Review */}
          <div
            className={`group p-5 sm:p-6 bg-gray-50 shadow-lg rounded-lg transform transition-all duration-1000 ease-out delay-700 ${
              showContent ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="overflow-hidden rounded-lg">
              <img
                src={customerReview}
                alt="Customer Review"
                className="rounded-lg mb-4 h-40 sm:h-48 w-full object-cover transform transition duration-700 group-hover:scale-110"
              />
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold mb-2 text-gray-800">
              Customer Reviews
            </h3>
            <p className="italic text-gray-600">
              "Absolutely delightful experience! The food, ambiance, and service
              were top-notch."
            </p>
            <p className="mt-2 text-sm font-semibold text-gray-500">– Sarah K.</p>
          </div>
        </div>
      </section>

      <Findus />
    </div>
  );
};

export default Welcome;