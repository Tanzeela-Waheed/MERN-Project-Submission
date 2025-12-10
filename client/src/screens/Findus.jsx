import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import restaurant from '../img/restaurant-hero.jpg';

const FindUs = () => {
  return (
    <div className="w-full min-h-screen bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <div
        className="relative w-full h-96 bg-cover bg-center transform transition-transform duration-700 hover:scale-105"
        style={{ backgroundImage: `url(${restaurant})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/60 flex flex-col items-center justify-center text-center animate-fadeIn">
          <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg animate-pulse">
            Find Us
          </h1>
          <p className="mt-2 text-white/80 text-lg md:text-xl">Bite N Spice Haven - Your Flavor Destination</p>
        </div>
      </div>

{/* Main Contact Section */}
<div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-12 py-10 md:py-12 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">

  {/* Left Side - Map & Info */}
  <div className="space-y-6">
    {/* Google Map Embed */}
    <div className="w-full h-56 sm:h-64 md:h-72 rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition duration-500">
      <iframe
        title="Bite N Spice Haven Location"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.45678234692!2d-122.41941508468107!3d37.77492977975961!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858064e567f71f%3A0x123456789abcdef0!2sBite%20N%20Spice%20Haven!5e0!3m2!1sen!2sus!4v1696349634567!5m2!1sen!2sus"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="rounded-2xl"
      ></iframe>
    </div>

    {/* Contact Info */}
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Contact Information</h2>
      <div className="flex flex-col gap-3 sm:gap-4">
        <p className="flex items-center gap-3 p-3 sm:p-4 bg-white rounded-xl shadow hover:shadow-lg transition">
          <FaMapMarkerAlt className="text-red-600 text-xl"/> 123 Flavor Street, Foodie City, Lahore
        </p>
        <p className="flex items-center gap-3 p-3 sm:p-4 bg-white rounded-xl shadow hover:shadow-lg transition">
          <FaPhoneAlt className="text-red-600 text-xl"/> +1 234 567 890
        </p>
        <p className="flex items-center gap-3 p-3 sm:p-4 bg-white rounded-xl shadow hover:shadow-lg transition">
          <FaEnvelope className="text-red-600 text-xl"/> contact@biten-spice.com
        </p>
      </div>

      {/* Opening Hours */}
      <div className="mt-3 sm:mt-4">
        <h3 className="text-xl font-semibold">Opening Hours</h3>
        <ul className="mt-1 sm:mt-2 space-y-1 text-gray-700 text-sm sm:text-base">
          <li>Mon - Fri: 12:00 PM - 10:00 PM</li>
          <li className="font-bold text-red-600">Fri - Sat Dinner Special: 6:00 PM - 11:00 PM</li>
          <li>Sun: 1:00 PM - 9:00 PM</li>
        </ul>
      </div>
    </div>
  </div>

  {/* Right Side - Contact Form */}
  <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8 relative overflow-hidden">

    {/* Subtle animated background */}
    <div className="absolute inset-0 bg-gradient-to-tr from-red-50 via-white to-red-50 opacity-20 rounded-2xl pointer-events-none animate-pulseSlow"></div>

    <h2 className="text-xl sm:text-2xl md:text-2xl font-semibold mb-4 sm:mb-6 relative z-10">Send Us a Message</h2>
    <form className="space-y-3 sm:space-y-4 relative z-10">
      <div className="relative">
        <input
          type="text"
          id="name"
          placeholder=" "
          className="peer w-full border border-gray-300 rounded-lg px-3 sm:px-4 pt-4 sm:pt-5 pb-2 focus:outline-none focus:ring-2 focus:ring-red-400 hover:shadow-md transition text-sm sm:text-base"
        />
        <label
          htmlFor="name"
          className="absolute left-3 sm:left-4 top-1 sm:top-2 text-gray-500 text-xs sm:text-sm peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm transition-all"
        >
          Name
        </label>
      </div>

      <div className="relative">
        <input
          type="email"
          id="email"
          placeholder=" "
          className="peer w-full border border-gray-300 rounded-lg px-3 sm:px-4 pt-4 sm:pt-5 pb-2 focus:outline-none focus:ring-2 focus:ring-red-400 hover:shadow-md transition text-sm sm:text-base"
        />
        <label
          htmlFor="email"
          className="absolute left-3 sm:left-4 top-1 sm:top-2 text-gray-500 text-xs sm:text-sm peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm transition-all"
        >
          Email
        </label>
      </div>

      <div className="relative">
        <textarea
          id="message"
          rows="4"
          placeholder=" "
          className="peer w-full border border-gray-300 rounded-lg px-3 sm:px-4 pt-4 sm:pt-5 pb-2 focus:outline-none focus:ring-2 focus:ring-red-400 hover:shadow-md transition text-sm sm:text-base"
        ></textarea>
        <label
          htmlFor="message"
          className="absolute left-3 sm:left-4 top-1 sm:top-2 text-gray-500 text-xs sm:text-sm peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm transition-all"
        >
          Message
        </label>
      </div>

      <button
        type="submit"
        className="bg-gradient-to-r from-red-500 to-red-700 text-white font-semibold px-4 sm:px-5 py-2 sm:py-3 rounded-lg hover:scale-105 transform transition shadow-lg text-sm sm:text-base"
      >
        Send Message
      </button>
    </form>
  </div>
</div>



    </div>
  );
};

export default FindUs;