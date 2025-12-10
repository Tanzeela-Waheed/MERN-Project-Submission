import React from "react";
// Images import
import bg from "../img/bg-image.jpg";
import chef1 from "../img/chef1.jpg";
import chef2 from "../img/chef2.jpg";
import chef3 from "../img/chef3.jpg";
import ambiance from "../img/ambiance.jpg";

const chefs = [
  { name: "Chef Lorenzo", role: "Head Chef", img: chef1 },
  { name: "Chef Amara", role: "Pastry Maestro", img: chef2 },
  { name: "Chef Kenji", role: "Sushi Expert", img: chef3 },
];

const Stories = () => {
  return (
    <div className="bg-black text-white font-[Poppins]">

      {/* Hero Section */}
      <div
        className="relative h-[85vh] flex items-center justify-center text-center"
        style={{
          backgroundImage: `url(${bg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"></div>
        <div className="relative z-10 px-6 sm:px-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#D4B07A] drop-shadow-lg tracking-wide">
            Our Story
          </h1>
          <p className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto text-gray-200 leading-relaxed">
            Where culinary passion meets timeless elegance. A journey of flavor,
            culture, and luxury.
          </p>
        </div>
      </div>

      {/* History */}
      <section className="max-w-6xl mx-auto py-16 sm:py-20 px-4 sm:px-6 md:px-12 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#D4B07A] mb-6 sm:mb-8">Our History</h2>
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 leading-relaxed">
          Since 2005, <span className="font-semibold">Bite n Spice Haven</span>{" "}
          has been redefining fine dining. Our vision was simple yet powerful:
          blend authentic flavors with luxury ambiance to craft memories that
          last forever.
        </p>
      </section>

      {/* Ambiance */}
      <section className="relative bg-[#111] py-16 sm:py-20 px-4 sm:px-6 md:px-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div>
            <h3 className="text-2xl sm:text-3xl md:text-3xl lg:text-3xl font-semibold text-[#D4B07A] mb-4 sm:mb-6">
              Ambiance & Culture
            </h3>
            <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed">
              Crystal chandeliers, velvet seating, and curated world-class
              interiors — our ambiance is crafted for sophistication. Every
              detail is designed to elevate your dining journey.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img
              src={ambiance}
              alt="Ambiance"
              className="object-cover w-full h-[300px] sm:h-[350px] md:h-[400px] lg:h-[450px] hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </section>

      {/* Chefs Section */}
      <section className="max-w-7xl mx-auto py-16 sm:py-20 px-4 sm:px-6 md:px-12">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-bold text-center text-[#D4B07A] mb-8 sm:mb-12">
          Meet Our Chefs
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
          {chefs.map((c, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden shadow-xl hover:shadow-[#D4B07A]/30 hover:scale-105 transition-transform duration-500"
            >
              <img
                src={c.img}
                alt={c.name}
                className="w-full h-[280px] sm:h-[320px] md:h-[360px] lg:h-[380px] object-cover"
              />
              <div className="p-4 sm:p-6 text-center">
                <h3 className="text-xl sm:text-2xl font-semibold text-[#D4B07A]">{c.name}</h3>
                <p className="text-xs sm:text-sm uppercase tracking-wide text-gray-400 mt-1">{c.role}</p>
                <p className="text-gray-400 mt-2 sm:mt-3 text-sm sm:text-base">
                  Masters of gourmet artistry, blending innovation with passion in every dish.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="bg-[#D4B07A] py-16 sm:py-20 text-center text-black px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-bold mb-2 sm:mb-4">Our Mission</h2>
        <p className="max-w-3xl mx-auto text-sm sm:text-base md:text-lg lg:text-xl font-medium italic">
          “We bring gourmet dining to life — blending tradition with innovation,
          and curating an unforgettable luxury experience for every guest.”
        </p>
      </section>

    </div>
  );
};

export default Stories;
